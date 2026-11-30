import { Place } from '../types/guide';

export interface RouteLeg {
  from: Place;
  to: Place;
  distanceKm: number;
  walkMinutes: number;
}

export interface OptimizedRoute {
  stops: Place[];
  legs: RouteLeg[];
  totalDistanceKm: number;
  totalWalkMinutes: number;
  osrmGeometry: [number, number][] | null; // [lat, lon][]
  isStreetSnapped: boolean;
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function chooseStartIndex(places: Place[], center: { lat: number; lon: number }): number {
  if (places.length <= 1) return 0;

  // Prefer iconic Old Town / central square / castle starting anchor closest to center
  let bestIdx = 0;
  let bestScore = Infinity;

  places.forEach((p, idx) => {
    const dist = haversineKm(center.lat, center.lon, p.lat, p.lon);
    const idLower = p.id.toLowerCase();
    const nameLower = p.nameIt.toLowerCase();
    const isCoreAnchor =
      idLower.includes('rynek') ||
      idLower.includes('stare-miasto') ||
      idLower.includes('dlugi-targ') ||
      idLower.includes('barbakan') ||
      nameLower.includes('stazione') ||
      nameLower.includes('piazza del mercato');

    const starBonus = p.stars === 2 ? 0.55 : p.stars === 1 ? 0.85 : 1.15;
    const anchorFactor = isCoreAnchor ? 0.45 : 1.0;
    const score = (dist + 0.12) * starBonus * anchorFactor;
    if (score < bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });

  return bestIdx;
}

/**
 * Computes a geographically shortest open walking tour using Nearest-Neighbor + 2-opt TSP.
 */
export function computeShortestWalkingTour(
  places: Place[],
  center: { lat: number; lon: number }
): OptimizedRoute {
  if (places.length === 0) {
    return {
      stops: [],
      legs: [],
      totalDistanceKm: 0,
      totalWalkMinutes: 0,
      osrmGeometry: null,
      isStreetSnapped: false,
    };
  }
  if (places.length === 1) {
    return {
      stops: [places[0]],
      legs: [],
      totalDistanceKm: 0,
      totalWalkMinutes: 0,
      osrmGeometry: null,
      isStreetSnapped: false,
    };
  }

  // Build distance matrix
  const n = places.length;
  const distMatrix: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = haversineKm(places[i].lat, places[i].lon, places[j].lat, places[j].lon);
      distMatrix[i][j] = d;
      distMatrix[j][i] = d;
    }
  }

  // Nearest-neighbor starting from chosen central anchor
  const startIdx = chooseStartIndex(places, center);
  const visited = new Array(n).fill(false);
  const order: number[] = [startIdx];
  visited[startIdx] = true;

  while (order.length < n) {
    const last = order[order.length - 1];
    let nearest = -1;
    let nearestDist = Infinity;
    for (let j = 0; j < n; j++) {
      if (!visited[j] && distMatrix[last][j] < nearestDist) {
        nearestDist = distMatrix[last][j];
        nearest = j;
      }
    }
    if (nearest === -1) break;
    visited[nearest] = true;
    order.push(nearest);
  }

  // 2-opt local optimization for open path (keep index 0 as logical starting anchor)
  let improved = true;
  let iterations = 0;
  while (improved && iterations < 80) {
    improved = false;
    iterations++;
    for (let i = 1; i < n - 1; i++) {
      for (let k = i + 1; k < n; k++) {
        const a = order[i - 1];
        const b = order[i];
        const c = order[k];
        const d = k + 1 < n ? order[k + 1] : -1;

        const currentCost =
          distMatrix[a][b] + (d !== -1 ? distMatrix[c][d] : 0);
        const swappedCost =
          distMatrix[a][c] + (d !== -1 ? distMatrix[b][d] : 0);

        if (swappedCost + 1e-6 < currentCost) {
          // Reverse segment [i..k]
          let left = i;
          let right = k;
          while (left < right) {
            const tmp = order[left];
            order[left] = order[right];
            order[right] = tmp;
            left++;
            right--;
          }
          improved = true;
        }
      }
    }
  }

  const stops = order.map((idx) => places[idx]);
  const legs: RouteLeg[] = [];
  let totalDistanceKm = 0;
  let totalWalkMinutes = 0;

  for (let i = 1; i < stops.length; i++) {
    const rawKm = haversineKm(
      stops[i - 1].lat,
      stops[i - 1].lon,
      stops[i].lat,
      stops[i].lon
    );
    // Urban street factor ~1.28x straight line
    const estKm = rawKm * 1.28;
    const mins = Math.max(1, Math.round((estKm / 4.4) * 60));
    legs.push({
      from: stops[i - 1],
      to: stops[i],
      distanceKm: estKm,
      walkMinutes: mins,
    });
    totalDistanceKm += estKm;
    totalWalkMinutes += mins;
  }

  return {
    stops,
    legs,
    totalDistanceKm,
    totalWalkMinutes,
    osrmGeometry: null,
    isStreetSnapped: false,
  };
}

interface OsrmCacheValue {
  geometry: [number, number][];
  legs: { distanceKm: number; walkMinutes: number }[];
  totalDistanceKm: number;
  totalWalkMinutes: number;
}

const osrmCache = new Map<string, OsrmCacheValue>();

/**
 * Optionally upgrades an already-optimized stop sequence with real pedestrian streets via OSRM.
 * Falls back silently to null when offline or beyond waypoint limits.
 */
export async function fetchOsrmPedestrianGeometry(
  stops: Place[],
  signal?: AbortSignal
): Promise<OsrmCacheValue | null> {
  if (stops.length < 2 || stops.length > 22) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  const key = stops.map((s) => `${s.lon.toFixed(4)},${s.lat.toFixed(4)}`).join(';');
  const cached = osrmCache.get(key);
  if (cached) return cached;

  try {
    const url = `https://router.project-osrm.org/route/v1/foot/${key}?overview=full&geometries=geojson`;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    if (signal) {
      signal.addEventListener('abort', () => controller.abort(), { once: true });
    }

    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return null;

    const data = await res.json();
    const route = data?.routes?.[0];
    const coords: [number, number][] | undefined = route?.geometry?.coordinates;
    if (!coords || coords.length < 2) return null;

    // GeoJSON is [lon, lat]; Leaflet expects [lat, lon]
    const geometry: [number, number][] = coords.map(([lon, lat]) => [lat, lon]);
    const totalDistanceKm = (route.distance || 0) / 1000;
    // Tourist pace ~4.4 km/h => ~73.3 m/min
    const totalWalkMinutes = Math.max(1, Math.round((route.distance || 0) / 73.3));

    const osrmLegs = Array.isArray(route.legs)
      ? route.legs.map((l: { distance?: number }) => {
          const dKm = (l.distance || 0) / 1000;
          return {
            distanceKm: dKm,
            walkMinutes: Math.max(1, Math.round((l.distance || 0) / 73.3)),
          };
        })
      : [];

    const value: OsrmCacheValue = {
      geometry,
      legs: osrmLegs,
      totalDistanceKm,
      totalWalkMinutes,
    };
    osrmCache.set(key, value);
    return value;
  } catch {
    return null;
  }
}
