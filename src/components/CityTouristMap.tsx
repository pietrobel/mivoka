import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Footprints,
  Info,
  Layers,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Route as RouteIcon,
  Tag,
  WifiOff,
  X,
} from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { CityMapGeometry } from '../types/cityMap';
import { City, Place } from '../types/guide';
import {
  OptimizedRoute,
  computeShortestWalkingTour,
  fetchOsrmPedestrianGeometry,
  haversineKm,
} from '../utils/routeOptimizer';
import {
  CATEGORY_LABELS,
  PLACE_TYPE_LABELS,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from './EditorialBadges';
import {
  BASEMAP_BY_ID,
  BASEMAP_OPTIONS,
  BasemapId,
  CartoConnectionStatus,
  CartoMapError,
  hasCartoApiKey,
  readStoredBasemap,
  writeStoredBasemap,
} from '../config/mapConfig';
import { LeafletCityMap } from './LeafletCityMap';
import { IOS_FULLSCREEN_HINT } from '../hooks/useFullscreen';
import { PolishNameInline } from './PolishNameBadge';

interface CityTouristMapProps {
  city: City;
  places: Place[];
  placeNumbers?: Map<string, number>;
  activePlaceIds?: Set<string>;
  focusPlaceId?: string | null;
  onOpenPlace: (placeId: string) => void;
  onOpenCityMap?: () => void;
  onAddPlaceToTrip?: (placeId: string) => void;
  compact?: boolean;
  fitViewport?: boolean;
  initialHideSidebar?: boolean;
  onCloseFullscreen?: () => void;
}

type RouteMode = 'essential' | 'core' | 'all' | 'none';
type MapEngine = 'street' | 'offline';

const CARTO_STATUS_LABELS: Record<CartoConnectionStatus, string> = {
  'not-requested': 'Non richiesta (OpenStreetMap attivo)',
  'missing-key': 'Chiave API assente',
  checking: 'Verifica connessione in corso…',
  connected: 'Connessa e attiva',
  'fallback-auth': 'Errore autorizzazione / chiave non valida',
  'fallback-service': 'Servizio CARTO temporaneamente non disponibile',
  'fallback-network': 'Rete non raggiungibile',
};

const VIEW_W = 860;
const VIEW_H = 520;
const KM_PER_DEG_LAT = 111.32;

function chooseNiceScaleKm(pxPerKm: number): { km: number; label: string; widthPx: number } {
  const candidates = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10, 20, 50];
  let best = candidates[0];
  let bestDiff = Infinity;
  for (const km of candidates) {
    const w = km * pxPerKm;
    const diff = Math.abs(w - 105);
    if (w >= 55 && w <= 165 && diff < bestDiff) {
      best = km;
      bestDiff = diff;
    }
  }
  const widthPx = Math.max(48, Math.min(180, best * pxPerKm));
  const label = best < 1 ? `${Math.round(best * 1000)} m` : `${best} km`;
  return { km: best, label, widthPx };
}

function getPinFill(place: Place): { fill: string; stroke: string; text: string } {
  if (place.unesco && place.stars === 2) {
    return { fill: '#1E3A5F', stroke: '#F2D184', text: '#FFFFFF' };
  }
  if (place.unesco) {
    return { fill: '#1E3A5F', stroke: '#FFFFFF', text: '#FFFFFF' };
  }
  if (
    place.type === 'parco-nazionale' ||
    place.type === 'parco-paesaggistico' ||
    place.type === 'natura'
  ) {
    return { fill: '#1F4D36', stroke: '#FFFFFF', text: '#FFFFFF' };
  }
  if (place.stars === 2) {
    return { fill: '#8B1E2B', stroke: '#FFFFFF', text: '#FFFFFF' };
  }
  if (place.stars === 1) {
    return { fill: '#B45309', stroke: '#FFFFFF', text: '#FFFFFF' };
  }
  return { fill: '#5C554E', stroke: '#FFFFFF', text: '#FFFFFF' };
}

export function CityTouristMap({
  city,
  places,
  placeNumbers,
  activePlaceIds,
  focusPlaceId,
  onOpenPlace,
  onOpenCityMap,
  onAddPlaceToTrip,
  compact = false,
  fitViewport = false,
  initialHideSidebar = false,
  onCloseFullscreen,
}: CityTouristMapProps) {
  const { cityMapGeometries } = useGuide();
  const geom = cityMapGeometries[city.id] as CityMapGeometry | undefined;

  const corePlaces = useMemo(() => {
    const coreCenterLon = geom?.historicCoreCenter?.[0] ?? city.lon;
    const coreCenterLat = geom?.historicCoreCenter?.[1] ?? city.lat;
    const radiusKm = geom?.historicCoreRadiusKm ?? 2.6;
    return places.filter(
      (p) => haversineKm(coreCenterLat, coreCenterLon, p.lat, p.lon) <= radiusKm
    );
  }, [city.lat, city.lon, geom, places]);

  const hasOuterSpread = useMemo(() => {
    if (places.length < 4 || corePlaces.length < 3) return false;
    const coreCenterLon = geom?.historicCoreCenter?.[0] ?? city.lon;
    const coreCenterLat = geom?.historicCoreCenter?.[1] ?? city.lat;
    const radiusKm = geom?.historicCoreRadiusKm ?? 2.6;
    return places.some(
      (p) => haversineKm(coreCenterLat, coreCenterLon, p.lat, p.lon) > radiusKm * 1.45
    );
  }, [city.lat, city.lon, corePlaces.length, geom, places]);

  const [mapEngine, setMapEngine] = useState<MapEngine>('street');
  const [basemapId, setBasemapId] = useState<BasemapId>(() => readStoredBasemap());
  const [effectiveBasemapId, setEffectiveBasemapId] = useState<BasemapId>(() =>
    readStoredBasemap()
  );
  const [cartoError, setCartoError] = useState<CartoMapError | null>(null);
  const [cartoStatus, setCartoStatus] = useState<CartoConnectionStatus>(() =>
    hasCartoApiKey() ? 'not-requested' : 'missing-key'
  );
  const [showMapInfo, setShowMapInfo] = useState(false);
  const [basemapRetryNonce, setBasemapRetryNonce] = useState(0);
  const [tilesOffline, setTilesOffline] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenHint, setFullscreenHint] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => !compact && !initialHideSidebar);
  const [scope, setScope] = useState<'core' | 'all'>(() =>
    hasOuterSpread && !compact ? 'core' : 'all'
  );

  const defaultRouteMode = useMemo<RouteMode>(() => {
    if (compact || places.length < 2) return 'none';
    const twoStarCore = (hasOuterSpread ? corePlaces : places).filter(
      (p) => p.stars === 2
    );
    if (twoStarCore.length >= 2) return 'essential';
    return hasOuterSpread ? 'core' : 'all';
  }, [compact, corePlaces, hasOuterSpread, places]);

  const [routeMode, setRouteMode] = useState<RouteMode>(defaultRouteMode);
  const [showLabels, setShowLabels] = useState<boolean>(!compact);
  const [sidebarTab, setSidebarTab] = useState<'places' | 'itinerary'>('places');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(
    focusPlaceId || places[0]?.id || null
  );
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);
  const [flyToPlaceId, setFlyToPlaceId] = useState<string | null>(null);
  const [fitTrigger, setFitTrigger] = useState(0);

  // Offline SVG pan/zoom state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const offlineWrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const leafletZoomControlsRef = useRef<{
    zoomIn: () => void;
    zoomOut: () => void;
    fitBounds: () => void;
  } | null>(null);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    moved: false,
  });

  // Reset on city change
  useEffect(() => {
    setScope(hasOuterSpread && !compact ? 'core' : 'all');
    setRouteMode(defaultRouteMode);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedPlaceId(focusPlaceId || places[0]?.id || null);
    setHoveredPlaceId(null);
    setFlyToPlaceId(null);
    setFitTrigger((n) => n + 1);
  }, [city.id, compact, defaultRouteMode, hasOuterSpread]);

  // Sync external focusPlaceId (e.g. clicking "Vedi sulla mappa")
  useEffect(() => {
    if (!focusPlaceId) return;
    setSelectedPlaceId(focusPlaceId);
    setFlyToPlaceId(focusPlaceId);
    const target = places.find((p) => p.id === focusPlaceId);
    if (target) {
      const coreCenterLon = geom?.historicCoreCenter?.[0] ?? city.lon;
      const coreCenterLat = geom?.historicCoreCenter?.[1] ?? city.lat;
      const radiusKm = geom?.historicCoreRadiusKm ?? 2.6;
      const isInCore =
        haversineKm(coreCenterLat, coreCenterLon, target.lat, target.lon) <= radiusKm;
      if (!isInCore && scope === 'core') {
        setScope('all');
      }
      setPan({ x: 0, y: 0 });
    }
  }, [focusPlaceId]);

  // Handle Fullscreen scroll lock & Escape key
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    const next = !isFullscreen;
    setIsFullscreen(next);
    if (next) {
      const isStandalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
      try {
        if (wrapperRef.current?.requestFullscreen && !document.fullscreenElement) {
          await wrapperRef.current.requestFullscreen();
          setFullscreenHint(false);
        } else if (!isStandalone && !document.fullscreenElement) {
          setFullscreenHint(true);
        }
      } catch {
        if (!isStandalone) {
          setFullscreenHint(true);
        }
      }
    } else {
      setFullscreenHint(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore
      }
    }
  };

  // Canonical numbering map
  const indexMap = useMemo(() => {
    if (placeNumbers) return placeNumbers;
    const m = new Map<string, number>();
    places.forEach((p, idx) => m.set(p.id, idx + 1));
    return m;
  }, [placeNumbers, places]);

  const scopedPlaces = useMemo(() => {
    if (compact && focusPlaceId) {
      const target = places.find((p) => p.id === focusPlaceId);
      if (target) {
        const nearby = places.filter(
          (p) => haversineKm(target.lat, target.lon, p.lat, p.lon) <= 3.2
        );
        return nearby.length >= 2 ? nearby : places;
      }
    }
    if (scope === 'core' && hasOuterSpread) {
      return corePlaces;
    }
    return places;
  }, [compact, corePlaces, focusPlaceId, hasOuterSpread, places, scope]);

  // Compute optimal 2-opt shortest route according to selected routeMode
  const baseOptimizedRoute = useMemo<OptimizedRoute | null>(() => {
    if (compact || routeMode === 'none') return null;

    const matchingPlaces = places.filter(
      (p) => !activePlaceIds || activePlaceIds.has(p.id)
    );

    let candidates: Place[] = [];
    if (routeMode === 'essential') {
      const basePool = hasOuterSpread
        ? matchingPlaces.filter((p) => corePlaces.some((cp) => cp.id === p.id))
        : matchingPlaces;
      const twoStars = basePool.filter((p) => p.stars === 2);
      candidates = twoStars.length >= 2 ? twoStars : basePool.slice(0, 8);
    } else if (routeMode === 'core') {
      const coreIds = new Set(corePlaces.map((p) => p.id));
      candidates = matchingPlaces.filter((p) => coreIds.has(p.id));
    } else {
      const scopeIds = new Set(scopedPlaces.map((p) => p.id));
      candidates = matchingPlaces.filter((p) => scopeIds.has(p.id));
    }

    if (candidates.length < 2) return null;

    const center = {
      lat: geom?.historicCoreCenter?.[1] ?? city.lat,
      lon: geom?.historicCoreCenter?.[0] ?? city.lon,
    };
    return computeShortestWalkingTour(candidates, center);
  }, [
    activePlaceIds,
    city.lat,
    city.lon,
    compact,
    corePlaces,
    geom,
    hasOuterSpread,
    places,
    routeMode,
    scopedPlaces,
  ]);

  // Optionally snap route onto real pedestrian streets using OSRM when online
  const [osrmEnhancedRoute, setOsrmEnhancedRoute] = useState<OptimizedRoute | null>(null);

  useEffect(() => {
    if (!baseOptimizedRoute || baseOptimizedRoute.stops.length < 2) {
      setOsrmEnhancedRoute(null);
      return;
    }

    setOsrmEnhancedRoute(baseOptimizedRoute);
    const controller = new AbortController();

    fetchOsrmPedestrianGeometry(baseOptimizedRoute.stops, controller.signal).then(
      (res) => {
        if (!res || controller.signal.aborted) return;
        const upgradedLegs = baseOptimizedRoute.legs.map((leg, i) => ({
          ...leg,
          distanceKm: res.legs[i]?.distanceKm ?? leg.distanceKm,
          walkMinutes: res.legs[i]?.walkMinutes ?? leg.walkMinutes,
        }));
        setOsrmEnhancedRoute({
          ...baseOptimizedRoute,
          legs: upgradedLegs,
          totalDistanceKm: res.totalDistanceKm,
          totalWalkMinutes: res.totalWalkMinutes,
          osrmGeometry: res.geometry,
          isStreetSnapped: true,
        });
      }
    );

    return () => controller.abort();
  }, [baseOptimizedRoute]);

  const activeRoute = osrmEnhancedRoute || baseOptimizedRoute;

  // Offline SVG Projection
  const projection = useMemo(() => {
    const pts = scopedPlaces.length > 0 ? scopedPlaces : places;
    let minLat = pts[0]?.lat ?? city.lat;
    let maxLat = minLat;
    let minLon = pts[0]?.lon ?? city.lon;
    let maxLon = minLon;

    for (const p of pts) {
      if (p.lat < minLat) minLat = p.lat;
      if (p.lat > maxLat) maxLat = p.lat;
      if (p.lon < minLon) minLon = p.lon;
      if (p.lon > maxLon) maxLon = p.lon;
    }

    const centerLat = (minLat + maxLat) / 2;
    const centerLon = (minLon + maxLon) / 2;
    const cosLat = Math.cos((centerLat * Math.PI) / 180);
    const kmPerDegLon = KM_PER_DEG_LAT * cosLat;

    const spanKmY = Math.max(0.9, (maxLat - minLat) * KM_PER_DEG_LAT);
    const spanKmX = Math.max(1.2, (maxLon - minLon) * kmPerDegLon);

    const paddedKmY = spanKmY * 1.42;
    const paddedKmX = spanKmX * 1.38;

    const basePxPerKm = Math.min(
      (VIEW_W - 90) / paddedKmX,
      (VIEW_H - 76) / paddedKmY
    );
    const pxPerKm = Math.min(480, Math.max(8, basePxPerKm)) * zoom;

    const project = (lon: number, lat: number): [number, number] => {
      const dxKm = (lon - centerLon) * kmPerDegLon;
      const dyKm = (centerLat - lat) * KM_PER_DEG_LAT;
      const x = VIEW_W / 2 + dxKm * pxPerKm + pan.x;
      const y = VIEW_H / 2 + dyKm * pxPerKm + pan.y;
      return [x, y];
    };

    return { centerLat, centerLon, kmPerDegLon, pxPerKm, project };
  }, [city.lat, city.lon, pan.x, pan.y, places, scopedPlaces, zoom]);

  // Attach non-passive wheel zoom for Offline SVG map (zoom toward cursor!)
  useEffect(() => {
    const el = offlineWrapRef.current;
    if (!el || mapEngine !== 'offline') return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      setZoom((prevZoom) => {
        const nextZoom = Math.min(6, Math.max(0.55, Number((prevZoom * factor).toFixed(3))));
        const ratio = nextZoom / prevZoom;
        const mouseSvgX = ((e.clientX - rect.left) / rect.width) * VIEW_W;
        const mouseSvgY = ((e.clientY - rect.top) / rect.height) * VIEW_H;
        setPan((prevPan) => ({
          x: mouseSvgX - VIEW_W / 2 - (mouseSvgX - VIEW_W / 2 - prevPan.x) * ratio,
          y: mouseSvgY - VIEW_H / 2 - (mouseSvgY - VIEW_H / 2 - prevPan.y) * ratio,
        }));
        return nextZoom;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [mapEngine]);

  const routeOrderMap = useMemo(() => {
    const m = new Map<string, number>();
    if (activeRoute) {
      activeRoute.stops.forEach((s, i) => m.set(s.id, i + 1));
    }
    return m;
  }, [activeRoute]);

  const positionedMarkers = useMemo(() => {
    const raw = places.map((p) => {
      const [ax, ay] = projection.project(p.lon, p.lat);
      const displayNum = routeOrderMap.get(p.id) ?? indexMap.get(p.id) ?? 0;
      return {
        place: p,
        num: displayNum,
        anchorX: ax,
        anchorY: ay,
        pinX: ax,
        pinY: ay,
        offset: false,
      };
    });

    const minDist = 23;
    for (let iter = 0; iter < 5; iter++) {
      for (let i = 0; i < raw.length; i++) {
        for (let j = i + 1; j < raw.length; j++) {
          const dx = raw[j].pinX - raw[i].pinX;
          const dy = raw[j].pinY - raw[i].pinY;
          const d = Math.hypot(dx, dy);
          if (d < minDist) {
            const angle =
              d > 0.1
                ? Math.atan2(dy, dx)
                : ((j * 137.5) % 360) * (Math.PI / 180);
            const push = (minDist - d) / 2 + 0.5;
            const ox = Math.cos(angle) * push;
            const oy = Math.sin(angle) * push;
            raw[i].pinX -= ox;
            raw[i].pinY -= oy;
            raw[j].pinX += ox;
            raw[j].pinY += oy;
            raw[i].offset = true;
            raw[j].offset = true;
          }
        }
      }
    }

    return raw;
  }, [indexMap, places, projection, routeOrderMap]);

  const scaleBar = useMemo(
    () => chooseNiceScaleKm(projection.pxPerKm),
    [projection.pxPerKm]
  );

  const inspectedPlace = useMemo(() => {
    const id = hoveredPlaceId || selectedPlaceId;
    return places.find((p) => p.id === id) || places[0] || null;
  }, [hoveredPlaceId, places, selectedPlaceId]);

  const inspectedNum = inspectedPlace
    ? routeOrderMap.get(inspectedPlace.id) ?? indexMap.get(inspectedPlace.id) ?? 1
    : 1;

  const gridLines = useMemo(() => {
    const stepKm = scaleBar.km >= 5 ? 5 : scaleBar.km >= 1 ? 1 : 0.5;
    const stepPx = stepKm * projection.pxPerKm;
    if (stepPx < 36) return { verticals: [] as number[], horizontals: [] as number[] };
    const verticals: number[] = [];
    const horizontals: number[] = [];
    const offsetX = ((VIEW_W / 2 + pan.x) % stepPx + stepPx) % stepPx;
    const offsetY = ((VIEW_H / 2 + pan.y) % stepPx + stepPx) % stepPx;
    for (let x = offsetX; x < VIEW_W; x += stepPx) verticals.push(x);
    for (let y = offsetY; y < VIEW_H; y += stepPx) horizontals.push(y);
    return { verticals, horizontals };
  }, [pan.x, pan.y, projection.pxPerKm, scaleBar.km]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement)?.closest('[data-map-pin="true"]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dxScreen = e.clientX - dragRef.current.startX;
    const dyScreen = e.clientY - dragRef.current.startY;
    if (Math.hypot(dxScreen, dyScreen) > 4) {
      dragRef.current.moved = true;
    }
    const dxSvg = (dxScreen / rect.width) * VIEW_W;
    const dySvg = (dyScreen / rect.height) * VIEW_H;
    setPan({
      x: dragRef.current.origPanX + dxSvg,
      y: dragRef.current.origPanY + dySvg,
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleZoomIn = () => {
    if (mapEngine === 'street' && leafletZoomControlsRef.current) {
      leafletZoomControlsRef.current.zoomIn();
    } else {
      setZoom((z) => Math.min(6, Number((z * 1.35).toFixed(2))));
    }
  };

  const handleZoomOut = () => {
    if (mapEngine === 'street' && leafletZoomControlsRef.current) {
      leafletZoomControlsRef.current.zoomOut();
    } else {
      setZoom((z) => Math.max(0.55, Number((z / 1.35).toFixed(2))));
    }
  };

  const handleResetView = () => {
    if (mapEngine === 'street' && leafletZoomControlsRef.current) {
      leafletZoomControlsRef.current.fitBounds();
    } else {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
    setFitTrigger((n) => n + 1);
  };

  const handleZoomControlsReady = useCallback(
    (controls: { zoomIn: () => void; zoomOut: () => void; fitBounds: () => void }) => {
      leafletZoomControlsRef.current = controls;
    },
    []
  );

  const handleTilesOffline = useCallback(() => {
    setTilesOffline(true);
    setMapEngine('offline');
  }, []);

  const handleSelectBasemap = useCallback((nextId: BasemapId) => {
    setBasemapId(nextId);
    writeStoredBasemap(nextId);
    setCartoError(null);
    setTilesOffline(false);
    setMapEngine('street');
  }, []);

  const handleRetryCarto = useCallback(() => {
    setCartoError(null);
    setTilesOffline(false);
    setMapEngine('street');
    setBasemapRetryNonce((n) => n + 1);
  }, []);

  const handleSelectFromList = (place: Place) => {
    setSelectedPlaceId(place.id);
    setFlyToPlaceId(place.id);
    const coreCenterLon = geom?.historicCoreCenter?.[0] ?? city.lon;
    const coreCenterLat = geom?.historicCoreCenter?.[1] ?? city.lat;
    const radiusKm = geom?.historicCoreRadiusKm ?? 2.6;
    const inCore =
      haversineKm(coreCenterLat, coreCenterLon, place.lat, place.lon) <= radiusKm;
    if (!inCore && scope === 'core') {
      setScope('all');
      setPan({ x: 0, y: 0 });
    }
  };

  const isOverlayScreen = isFullscreen || Boolean(onCloseFullscreen);
  const fillsScreen = isOverlayScreen || fitViewport;
  const showSidebar = !compact && sidebarOpen;

  return (
    <div
      ref={wrapperRef}
      className={`${
        isOverlayScreen
          ? 'fixed inset-0 z-[100] mivoka-reader-shell bg-white flex flex-col overflow-hidden'
          : `bg-white border border-[#E2DBD0] rounded-sm overflow-hidden print-break-avoid ${
              fitViewport ? 'h-full flex flex-col min-h-0' : ''
            }`
      }`}
    >
      {/* Toolbar superiore */}
      <div className="no-print border-b border-[#E2DBD0] bg-[#F7F4EE] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          {onCloseFullscreen && (
            <button
              type="button"
              onClick={onCloseFullscreen}
              className="touch-target lg:min-h-[2rem] inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Torna alla lettura</span>
            </button>
          )}
          {/* Motore cartografico: Stradario Online vs Pianta Offline */}
          <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => {
                setTilesOffline(false);
                setMapEngine('street');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mapEngine === 'street'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#292524] hover:bg-[#EFEAE0]'
              }`}
              title="Mappa stradale completa con vie, piazze e mezzi pubblici"
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Stradario</span>
            </button>
            <button
              type="button"
              onClick={() => setMapEngine('offline')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border-l border-[#D8D0C3] transition-colors cursor-pointer whitespace-nowrap ${
                mapEngine === 'offline'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#292524] hover:bg-[#EFEAE0]'
              }`}
              title="Pianta vettoriale disponibile anche offline e in stampa A4"
            >
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Offline / Stampa</span>
            </button>
          </div>

          {/* Selettore sfondo cartografico (indica sempre la cartografia effettivamente visualizzata) */}
          <div className="flex items-center gap-1.5">
            <label
              htmlFor={`basemap-select-${city.id}`}
              className="sm:hidden text-[11px] font-semibold text-[#5C554E]"
            >
              Sfondo:
            </label>
            <select
              id={`basemap-select-${city.id}`}
              aria-label="Seleziona sfondo cartografico"
              value={mapEngine === 'street' ? effectiveBasemapId : basemapId}
              onChange={(e) => handleSelectBasemap(e.target.value as BasemapId)}
              className="sm:hidden text-xs bg-white border border-[#D8D0C3] rounded-sm px-2 py-1.5 font-medium text-[#1C1917]"
            >
              {BASEMAP_OPTIONS.map((opt) => {
                const isFallback =
                  mapEngine === 'street' &&
                  effectiveBasemapId !== basemapId &&
                  basemapId === opt.id;
                return (
                  <option key={opt.id} value={opt.id}>
                    {isFallback ? `${opt.label} (non disp.)` : opt.label}
                  </option>
                );
              })}
            </select>

            <div
              role="group"
              aria-label="Sfondo cartografico"
              className="hidden sm:inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white"
            >
              {BASEMAP_OPTIONS.map((opt, idx) => {
                const isActive =
                  mapEngine === 'street' && effectiveBasemapId === opt.id;
                const isRequestedFallback =
                  mapEngine === 'street' &&
                  effectiveBasemapId !== basemapId &&
                  basemapId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectBasemap(opt.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      idx > 0 ? 'border-l border-[#D8D0C3]' : ''
                    } ${
                      isActive
                        ? 'bg-[#8B1E2B] text-white font-semibold'
                        : isRequestedFallback
                        ? 'bg-[#FDF7E7] text-[#6B4205]'
                        : 'text-[#292524] hover:bg-[#EFEAE0]'
                    }`}
                    title={
                      isRequestedFallback
                        ? `${opt.label} richiesto ma non disponibile: attiva cartografia ${BASEMAP_BY_ID[effectiveBasemapId]?.label}`
                        : `Attiva sfondo ${opt.label}`
                    }
                  >
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-white shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{opt.label}</span>
                    {isRequestedFallback && (
                      <span className="text-[10px] opacity-85">(non disp.)</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {hasOuterSpread && !compact && (
            <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => {
                  setScope('core');
                  setFitTrigger((n) => n + 1);
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className={`px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'core'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-[#EFEAE0]'
                }`}
              >
                Centro ({corePlaces.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setScope('all');
                  setFitTrigger((n) => n + 1);
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className={`px-2.5 py-1.5 text-xs font-medium border-l border-[#D8D0C3] transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'all'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-[#EFEAE0]'
                }`}
              >
                Tutta l’area ({places.length})
              </button>
            </div>
          )}

          {/* Selettore percorso ottimizzato */}
          {!compact && places.length >= 2 && (
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#D8D0C3] rounded-sm px-2 py-1">
              <RouteIcon className="w-3.5 h-3.5 text-[#8B1E2B] shrink-0" aria-hidden="true" />
              <label htmlFor={`route-mode-${city.id}`} className="sr-only">
                Modalità percorso a piedi
              </label>
              <select
                id={`route-mode-${city.id}`}
                value={routeMode}
                onChange={(e) => {
                  const val = e.target.value as RouteMode;
                  setRouteMode(val);
                  if (val !== 'none') setSidebarTab('itinerary');
                }}
                className="text-xs bg-transparent text-[#1C1917] font-medium focus:outline-none cursor-pointer"
              >
                <option value="essential">Percorso Essenziale (★★ più breve)</option>
                <option value="core">Passeggiata Centro storico (più breve)</option>
                <option value="all">Tutte le tappe visibili (2-opt)</option>
                <option value="none">Nessun percorso</option>
              </select>
            </div>
          )}

          {!compact && (
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                showLabels
                  ? 'bg-[#EFEAE0] text-[#1C1917] border-[#B7AEA0]'
                  : 'bg-white text-[#5C554E] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Etichette</span>
            </button>
          )}
        </div>

        {/* Controlli zoom, centratura e schermo intero */}
        <div className="flex items-center gap-[0.375rem]">
          <button
            type="button"
            onClick={handleZoomIn}
            className="touch-target lg:min-h-[2rem] lg:min-w-[2rem] inline-flex items-center justify-center p-[0.375rem] bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
            title="Ingrandisci mappa (+)"
            aria-label="Ingrandisci mappa"
          >
            <Plus className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="touch-target lg:min-h-[2rem] lg:min-w-[2rem] inline-flex items-center justify-center p-[0.375rem] bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
            title="Rimpicciolisci mappa (-)"
            aria-label="Rimpicciolisci mappa"
          >
            <Minus className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.375rem] text-[0.75rem] font-medium bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer whitespace-nowrap"
            title="Inquadra tutte le tappe"
          >
            <LocateFixed className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
            <span>Centra</span>
          </button>
          {!compact && (
            <button
              type="button"
              onClick={() => {
                setSidebarOpen((v) => !v);
                setFitTrigger((n) => n + 1);
              }}
              aria-pressed={sidebarOpen}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                sidebarOpen
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
              title="Mostra o nascondi elenco luoghi e percorso"
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Elenco ({places.length})</span>
            </button>
          )}
          {!onCloseFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.375rem] text-[0.75rem] font-semibold rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                isFullscreen
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B] hover:bg-[#6D1520]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
              title={isFullscreen ? 'Esci da schermo intero (Esc)' : 'Apri mappa a schermo intero'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                  <span>Esci</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                  <span>Schermo intero</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isFullscreen && fullscreenHint && (
        <div
          role="status"
          className="no-print bg-[#1C1917] text-[#FAF8F4] border-b border-[#3D3631] px-[1rem] py-[0.5rem] text-[0.75rem] flex items-center justify-between gap-[0.75rem] shrink-0"
        >
          <span>{IOS_FULLSCREEN_HINT}</span>
          <button
            type="button"
            onClick={() => setFullscreenHint(false)}
            className="touch-target inline-flex items-center justify-center px-[0.5rem] text-[#FAF8F4] hover:bg-[#2D2723] rounded-sm cursor-pointer shrink-0"
            aria-label="Chiudi avviso schermo intero"
          >
            <X className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Avviso discreto se passato automaticamente in offline */}
      {tilesOffline && mapEngine === 'offline' && (
        <div className="no-print bg-[#FDF7E7] border-b border-[#E6CE91] px-4 py-1.5 text-[11px] text-[#6B4205]">
          Connessione alle mappe stradali non disponibile: attivata la pianta vettoriale offline integrata.
        </div>
      )}

      {/* Avviso discreto in caso di chiave CARTO assente o errore del servizio CARTO */}
      {mapEngine === 'street' && cartoError && (
        <div
          role="status"
          className="no-print bg-[#FDF7E7] border-b border-[#E6CE91] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B4205]"
        >
          <span>{cartoError.message}</span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectBasemap('osm-standard')}
              className="px-2 py-0.5 font-semibold bg-white border border-[#D8C188] text-[#1C1917] rounded-sm hover:bg-[#FAF8F4] cursor-pointer"
            >
              Usa OpenStreetMap Standard
            </button>
            {cartoError.kind !== 'missing-key' && (
              <button
                type="button"
                onClick={handleRetryCarto}
                className="px-2 py-0.5 font-medium text-[#6B4205] hover:underline cursor-pointer"
              >
                Riprova CARTO
              </button>
            )}
          </div>
        </div>
      )}

      {/* Corpo principale: Mappa + Pannello laterale */}
      <div
        className={`grid grid-cols-1 ${showSidebar ? 'md:grid-cols-12' : ''} ${
          fillsScreen ? 'flex-1 min-h-0' : ''
        } items-stretch`}
      >
        <div
          className={`${
            showSidebar ? 'md:col-span-8' : ''
          } relative bg-[#F5F1E8] flex flex-col ${
            fillsScreen ? 'h-full min-h-0' : ''
          }`}
        >
          {/* Stradario reale interattivo (Leaflet + CARTO Voyager/Positron + OpenStreetMap + OSRM) */}
          {mapEngine === 'street' && (
            <div
              className={`print:hidden ${
                fillsScreen ? 'flex-1 min-h-0 flex flex-col' : ''
              }`}
            >
              <LeafletCityMap
                city={city}
                places={places}
                scopedPlaces={scopedPlaces}
                placeNumbers={indexMap}
                activePlaceIds={activePlaceIds}
                selectedPlaceId={selectedPlaceId}
                activeRoute={activeRoute}
                basemapId={basemapId}
                retryNonce={basemapRetryNonce}
                showLabels={showLabels}
                isFullscreen={isOverlayScreen}
                fitViewport={fitViewport}
                fitParent={fillsScreen}
                fitTrigger={fitTrigger}
                flyToPlaceId={flyToPlaceId}
                compact={compact}
                onSelectPlace={(id) => setSelectedPlaceId(id)}
                onOpenPlace={onOpenPlace}
                onTilesOffline={handleTilesOffline}
                onCartoError={setCartoError}
                onCartoStatusChange={setCartoStatus}
                onEffectiveBasemapChange={setEffectiveBasemapId}
                onZoomControlsReady={handleZoomControlsReady}
              />
            </div>
          )}

          {/* Pianta vettoriale Offline (con strade, piazze, stazioni, ponti, zoom rotellina) — sempre usata anche in stampa A4 */}
          <div
            ref={offlineWrapRef}
            className={`${
              mapEngine === 'offline' ? 'flex' : 'hidden print:block'
            } relative bg-[#F5F1E8] select-none items-center justify-center ${
              fillsScreen ? 'flex-1 min-h-0' : ''
            }`}
          >
            <svg
              ref={svgRef}
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className={`w-full ${
                fillsScreen ? 'h-full' : 'h-auto'
              } block cursor-grab active:cursor-grabbing touch-none`}
              role="img"
              aria-label={`Pianta offline di ${city.nameIt} con ${places.length} luoghi da visitare`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="#F5F1E8" />

              {/* Reticolo chilometrico */}
              <g stroke="#E6DFD1" strokeWidth="0.75">
                {gridLines.verticals.map((x, idx) => (
                  <line key={`vg-${idx}`} x1={x} y1={0} x2={x} y2={VIEW_H} />
                ))}
                {gridLines.horizontals.map((y, idx) => (
                  <line key={`hg-${idx}`} x1={0} y1={y} x2={VIEW_W} y2={y} />
                ))}
              </g>

              {/* Aree verdi e parchi */}
              {geom?.greens.map((gz) => {
                const pts = gz.points
                  .map(([lon, lat]) => projection.project(lon, lat).join(','))
                  .join(' ');
                return (
                  <polygon
                    key={gz.id}
                    points={pts}
                    fill="#DCE7D6"
                    stroke="#B8CCA9"
                    strokeWidth="1"
                    opacity="0.88"
                  >
                    <title>{gz.name}</title>
                  </polygon>
                );
              })}

              {/* Mari, laghi e fiumi */}
              {geom?.waters.map((w) => {
                const pts = w.points
                  .map(([lon, lat]) => projection.project(lon, lat).join(','))
                  .join(' ');
                if (w.closed) {
                  return (
                    <polygon
                      key={w.id}
                      points={pts}
                      fill="#D4E3ED"
                      stroke="#A6C4D8"
                      strokeWidth="1.2"
                    >
                      <title>{w.name}</title>
                    </polygon>
                  );
                }
                const sw = Math.max(3.5, (w.widthKm ?? 0.1) * projection.pxPerKm);
                return (
                  <polyline
                    key={w.id}
                    points={pts}
                    fill="none"
                    stroke="#C9DCE9"
                    strokeWidth={sw}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <title>{w.name}</title>
                  </polyline>
                );
              })}

              {/* Rete stradale principale */}
              {geom?.streets.map((st) => {
                const pts = st.points
                  .map(([lon, lat]) => projection.project(lon, lat).join(','))
                  .join(' ');
                const strokeW = st.kind === 'avenue' ? 5 : 3.2;
                const labelPt =
                  st.points[st.labelAt ?? Math.floor(st.points.length / 2)];
                const [lx, ly] = projection.project(labelPt[0], labelPt[1]);

                return (
                  <g key={st.id}>
                    <polyline
                      points={pts}
                      fill="none"
                      stroke="#D5CCBE"
                      strokeWidth={strokeW + 1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polyline
                      points={pts}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={strokeW}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {lx > 20 && lx < VIEW_W - 20 && ly > 20 && ly < VIEW_H - 20 && (
                      <text
                        x={lx}
                        y={ly - 4}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="600"
                        fill="#5C554E"
                        stroke="#F5F1E8"
                        strokeWidth="2.4"
                        paintOrder="stroke"
                        fontFamily="system-ui, sans-serif"
                      >
                        {st.name}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Assi storici / Strade reali */}
              {geom?.axes.map((ax) => {
                const pts = ax.points
                  .map(([lon, lat]) => projection.project(lon, lat).join(','))
                  .join(' ');
                if (ax.closed) {
                  return (
                    <polygon
                      key={ax.id}
                      points={pts}
                      fill="none"
                      stroke="#A98C70"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                    >
                      <title>{ax.name}</title>
                    </polygon>
                  );
                }
                return (
                  <polyline
                    key={ax.id}
                    points={pts}
                    fill="none"
                    stroke={ax.kind === 'royal-route' ? '#C79B59' : '#B49E88'}
                    strokeWidth={ax.kind === 'royal-route' ? 3 : 2}
                    strokeDasharray={ax.kind === 'royal-route' ? 'none' : '4 3'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.75"
                  >
                    <title>{ax.name}</title>
                  </polyline>
                );
              })}

              {/* Punti di riferimento: stazioni ferroviarie, ponti e piazze */}
              {geom?.landmarks.map((lm) => {
                const [lx, ly] = projection.project(lm.lon, lm.lat);
                if (lx < -30 || lx > VIEW_W + 30 || ly < -20 || ly > VIEW_H + 20) {
                  return null;
                }
                if (lm.kind === 'station') {
                  return (
                    <g key={lm.id} transform={`translate(${lx}, ${ly})`}>
                      <rect
                        x="-9"
                        y="-7"
                        width="18"
                        height="14"
                        rx="2"
                        fill="#1C1917"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                      <text
                        textAnchor="middle"
                        y="3"
                        fontSize="7.5"
                        fontWeight="700"
                        fill="#FFFFFF"
                      >
                        FS
                      </text>
                      <text
                        x="13"
                        y="3"
                        fontSize="8.5"
                        fontWeight="700"
                        fill="#1C1917"
                        stroke="#F5F1E8"
                        strokeWidth="2.4"
                        paintOrder="stroke"
                      >
                        {lm.name}
                      </text>
                    </g>
                  );
                }
                if (lm.kind === 'bridge') {
                  return (
                    <g key={lm.id} transform={`translate(${lx}, ${ly})`}>
                      <rect
                        x="-3"
                        y="-3"
                        width="6"
                        height="6"
                        fill="#4B677C"
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                      <text
                        x="7"
                        y="3"
                        fontSize="8"
                        fontStyle="italic"
                        fill="#3B5366"
                        stroke="#F5F1E8"
                        strokeWidth="2"
                        paintOrder="stroke"
                      >
                        {lm.name}
                      </text>
                    </g>
                  );
                }
                return (
                  <g key={lm.id} transform={`translate(${lx}, ${ly})`}>
                    <circle r="3" fill="#B49E88" stroke="#FFFFFF" strokeWidth="1" />
                    <text
                      x="6"
                      y="3"
                      fontSize="8"
                      fill="#5C554E"
                      stroke="#F5F1E8"
                      strokeWidth="2"
                      paintOrder="stroke"
                    >
                      {lm.name}
                    </text>
                  </g>
                );
              })}

              {/* Etichette dei quartieri */}
              <g className="pointer-events-none">
                {geom?.districts.map((d) => {
                  const [dx, dy] = projection.project(d.lon, d.lat);
                  if (dx < -40 || dx > VIEW_W + 40 || dy < -20 || dy > VIEW_H + 20) {
                    return null;
                  }
                  return (
                    <text
                      key={d.name}
                      x={dx}
                      y={dy}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      letterSpacing="2"
                      fill="#7D7469"
                      opacity="0.72"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {d.name}
                    </text>
                  );
                })}
              </g>

              {/* Percorso ottimizzato (OSRM o 2-opt) */}
              {activeRoute && activeRoute.stops.length > 1 && (
                <polyline
                  points={(activeRoute.osrmGeometry && activeRoute.osrmGeometry.length > 1
                    ? activeRoute.osrmGeometry.map(([lat, lon]) =>
                        projection.project(lon, lat).join(',')
                      )
                    : activeRoute.stops.map((s) =>
                        projection.project(s.lon, s.lat).join(',')
                      )
                  ).join(' ')}
                  fill="none"
                  stroke="#8B1E2B"
                  strokeWidth="2.4"
                  strokeDasharray={activeRoute.isStreetSnapped ? undefined : '6 4'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
              )}

              {/* Marker numerati */}
              {positionedMarkers.map((m) => {
                const isSelected = (hoveredPlaceId || selectedPlaceId) === m.place.id;
                const isMatch = !activePlaceIds || activePlaceIds.has(m.place.id);
                const colors = getPinFill(m.place);
                const r = isSelected ? 13 : m.place.stars === 2 ? 11.5 : 10;

                return (
                  <g
                    key={m.place.id}
                    data-map-pin="true"
                    className="cursor-pointer"
                    opacity={isMatch ? 1 : 0.24}
                    onMouseEnter={() => setHoveredPlaceId(m.place.id)}
                    onMouseLeave={() => setHoveredPlaceId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlaceId(m.place.id);
                      if (compact && m.place.id !== focusPlaceId) {
                        onOpenPlace(m.place.id);
                      }
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      onOpenPlace(m.place.id);
                    }}
                  >
                    {m.offset && (
                      <>
                        <line
                          x1={m.anchorX}
                          y1={m.anchorY}
                          x2={m.pinX}
                          y2={m.pinY}
                          stroke={colors.fill}
                          strokeWidth="1.2"
                          strokeDasharray="2 2"
                        />
                        <circle cx={m.anchorX} cy={m.anchorY} r="2.2" fill={colors.fill} />
                      </>
                    )}

                    {isSelected && (
                      <circle
                        cx={m.pinX}
                        cy={m.pinY}
                        r={r + 4.5}
                        fill="none"
                        stroke="#8B1E2B"
                        strokeWidth="2"
                        opacity="0.9"
                      />
                    )}

                    <circle
                      cx={m.pinX}
                      cy={m.pinY}
                      r={r}
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth={m.place.unesco ? 2 : 1.6}
                    />
                    <text
                      x={m.pinX}
                      y={m.pinY + 3.5}
                      textAnchor="middle"
                      fontSize={m.num >= 10 ? '9' : '10'}
                      fontWeight="700"
                      fill={colors.text}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {m.num}
                    </text>

                    {((showLabels && isMatch && (m.place.stars >= 1 || zoom >= 1.3)) ||
                      isSelected) && (
                      <text
                        x={m.pinX + r + 5}
                        y={m.pinY + 3.5}
                        fontSize={isSelected ? '11.5' : '10'}
                        fontWeight={isSelected ? '700' : '600'}
                        fill="#1C1917"
                        stroke="#F5F1E8"
                        strokeWidth="3.2"
                        paintOrder="stroke"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {m.place.nameIt.length > 30
                          ? `${m.place.nameIt.slice(0, 29)}…`
                          : m.place.nameIt}
                      </text>
                    )}

                    <title>{`${m.num}. ${m.place.nameIt} (${m.place.namePl})`}</title>
                  </g>
                );
              })}

              {/* Rosa dei venti */}
              <g transform={`translate(${VIEW_W - 38}, 38)`} className="pointer-events-none">
                <circle r="18" fill="#FAF8F4" fillOpacity="0.9" stroke="#CFC6B8" strokeWidth="1" />
                <polygon points="0,-12 3.2,0 0,-3 -3.2,0" fill="#8B1E2B" />
                <polygon points="0,12 3.2,0 0,3 -3.2,0" fill="#A99E90" />
                <text x="0" y="-14" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1C1917">
                  N
                </text>
              </g>

              {/* Scala metrica reale */}
              <g transform={`translate(18, ${VIEW_H - 28})`} className="pointer-events-none">
                <rect
                  x="-6"
                  y="-14"
                  width={scaleBar.widthPx + 18}
                  height="24"
                  rx="2"
                  fill="#FAF8F4"
                  fillOpacity="0.92"
                  stroke="#D8D0C3"
                  strokeWidth="0.8"
                />
                <line
                  x1="2"
                  y1="2"
                  x2={2 + scaleBar.widthPx}
                  y2="2"
                  stroke="#1C1917"
                  strokeWidth="2"
                />
                <line x1="2" y1="-2" x2="2" y2="5" stroke="#1C1917" strokeWidth="1.5" />
                <line
                  x1={2 + scaleBar.widthPx}
                  y1="-2"
                  x2={2 + scaleBar.widthPx}
                  y2="5"
                  stroke="#1C1917"
                  strokeWidth="1.5"
                />
                <text
                  x="2"
                  y="-4"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#1C1917"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {scaleBar.label}
                </text>
              </g>
            </svg>
          </div>

          {/* Legenda inferiore + riepilogo percorso */}
          <div className="border-t border-[#E2DBD0] bg-[#FAF8F4] px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#433E39] shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B1E2B] inline-block" />
              <span>★★ Imperdibile</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309] inline-block" />
              <span>★ Consigliato</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1E3A5F] ring-1 ring-[#F2D184] inline-block" />
              <span>UNESCO</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1F4D36] inline-block" />
              <span>Parco / Natura</span>
            </span>
            {activeRoute && activeRoute.stops.length > 1 && (
              <span className="inline-flex items-center gap-1.5 font-medium text-[#8B1E2B]">
                <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Percorso ottimizzato: {activeRoute.stops.length} tappe ·{' '}
                  {activeRoute.totalDistanceKm.toFixed(1)} km (~{activeRoute.totalWalkMinutes} min a piedi)
                </span>
              </span>
            )}
            <div className="no-print ml-auto flex items-center gap-2.5">
              <span className="text-[11px] text-[#5C554E]">
                Cartografia caricata:{' '}
                <strong className="text-[#1C1917]">
                  {mapEngine === 'offline'
                    ? 'Pianta offline'
                    : BASEMAP_BY_ID[effectiveBasemapId]?.label}
                </strong>
              </span>
              <button
                type="button"
                aria-expanded={showMapInfo}
                onClick={() => setShowMapInfo((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-white border border-[#D8D0C3] rounded-sm text-[#292524] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <Info className="w-3 h-3 text-[#8B1E2B]" aria-hidden="true" />
                <span>Informazioni cartografia</span>
              </button>
            </div>
            {compact && onOpenCityMap && (
              <button
                type="button"
                onClick={onOpenCityMap}
                className="no-print font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Apri mappa completa di {city.nameIt} →
              </button>
            )}
          </div>

          {showMapInfo && (
            <div
              role="region"
              aria-label="Informazioni cartografia"
              className="no-print border-t border-[#E2DBD0] bg-[#F7F4EE] px-4 py-2.5 text-[11px] text-[#292524] shrink-0"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-semibold text-[#1C1917]">
                  Informazioni cartografia
                </span>
                <button
                  type="button"
                  onClick={() => setShowMapInfo(false)}
                  className="p-0.5 text-[#5C554E] hover:text-[#1C1917] cursor-pointer"
                  aria-label="Chiudi informazioni cartografia"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                <div className="flex gap-1.5">
                  <dt className="text-[#5C554E]">Cartografia selezionata:</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {BASEMAP_BY_ID[basemapId]?.label}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-[#5C554E]">Cartografia caricata:</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {mapEngine === 'offline'
                      ? 'Pianta vettoriale offline (SVG)'
                      : BASEMAP_BY_ID[effectiveBasemapId]?.label}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-[#5C554E]">Stato connessione CARTO:</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {CARTO_STATUS_LABELS[cartoStatus]}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-[#5C554E]">Variabile VITE_CARTO_API_KEY:</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {hasCartoApiKey() ? 'Configurata' : 'Assente'}
                  </dd>
                </div>
                <div className="sm:col-span-2 flex gap-1.5">
                  <dt className="text-[#5C554E] shrink-0">Motivo del fallback:</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {mapEngine === 'offline' && tilesOffline
                      ? 'Tessere online non raggiungibili (modalità offline attivata).'
                      : cartoError
                      ? cartoError.message
                      : 'Nessun fallback attivo.'}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {/* Pannello laterale: scheda monumento selezionato + Itinerario / Indice */}
        {showSidebar && (
          <aside
            className={`md:col-span-4 border-t md:border-t-0 md:border-l border-[#E2DBD0] bg-white flex flex-col min-h-0 ${
              fillsScreen ? 'md:h-full max-h-[40dvh] md:max-h-none' : 'max-h-[34rem]'
            }`}
          >
            {inspectedPlace && (
              <div className="p-4 border-b border-[#E2DBD0] bg-[#FAF8F4] space-y-2.5 shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono tabular-nums text-xs font-bold px-2 py-0.5 bg-[#8B1E2B] text-white rounded-sm">
                      #{inspectedNum}
                    </span>
                    <StarBadge stars={inspectedPlace.stars} compact />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {inspectedPlace.unesco && <UnescoInsignia compact />}
                    {inspectedPlace.verificationNote && (
                      <VerificationNotice note={inspectedPlace.verificationNote} compact />
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] leading-snug flex flex-wrap items-baseline gap-1.5">
                    <span>{inspectedPlace.nameIt}</span>
                    <PolishNameInline
                      namePl={inspectedPlace.namePl}
                      nameIt={inspectedPlace.nameIt}
                      size="xs"
                    />
                  </h3>
                  <p className="text-xs text-[#5C554E] mt-0.5">
                    {PLACE_TYPE_LABELS[inspectedPlace.type]} ·{' '}
                    {inspectedPlace.categories.map((c) => CATEGORY_LABELS[c]).join(' / ')}
                  </p>
                </div>

                <p className="text-xs text-[#292524] leading-relaxed line-clamp-3">
                  {inspectedPlace.description.presentation}
                </p>

                <div className="text-[11px] text-[#5C554E] flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[#8B1E2B] shrink-0" aria-hidden="true" />
                    <span className="truncate">{inspectedPlace.zone}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums shrink-0">
                    {(() => {
                      const d = haversineKm(
                        city.lat,
                        city.lon,
                        inspectedPlace.lat,
                        inspectedPlace.lon
                      );
                      return d < 1
                        ? `${Math.round(d * 1000)} m dal centro`
                        : `${d.toFixed(1)} km dal centro`;
                    })()}
                  </span>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenPlace(inspectedPlace.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] cursor-pointer"
                  >
                    <span>Apri scheda completa</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </button>
                  {onAddPlaceToTrip && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddPlaceToTrip(inspectedPlace.id);
                        setAddedFeedbackId(inspectedPlace.id);
                        setTimeout(() => setAddedFeedbackId(null), 1800);
                      }}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      {addedFeedbackId === inspectedPlace.id ? 'Aggiunto!' : '+ Al mio viaggio'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Tabs laterali: Percorso ottimizzato vs Indice completo */}
            <div className="border-b border-[#E2DBD0] bg-white px-3 py-2 flex items-center justify-between gap-2 shrink-0">
              <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSidebarTab('places')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    sidebarTab === 'places'
                      ? 'bg-[#1C1917] text-white'
                      : 'text-[#433E39] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  <span>Luoghi ({places.length})</span>
                </button>
                {activeRoute && activeRoute.stops.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSidebarTab('itinerary')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border-l border-[#D8D0C3] cursor-pointer ${
                      sidebarTab === 'itinerary'
                        ? 'bg-[#8B1E2B] text-white'
                        : 'text-[#433E39] hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <Footprints className="w-3 h-3" aria-hidden="true" />
                    <span>Percorso ({activeRoute.stops.length})</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#F2EEE6]">
              {sidebarTab === 'itinerary' && activeRoute && activeRoute.stops.length > 1 ? (
                activeRoute.stops.map((stop, idx) => {
                  const leg = idx > 0 ? activeRoute.legs[idx - 1] : null;
                  const isSelected = selectedPlaceId === stop.id;
                  const colors = getPinFill(stop);

                  return (
                    <div key={`step-${stop.id}`}>
                      {leg && (
                        <div className="px-4 py-1 bg-[#FAF8F4] text-[11px] text-[#5C554E] flex items-center gap-2 border-b border-[#F2EEE6]">
                          <span aria-hidden="true">↓</span>
                          <span className="font-mono tabular-nums">
                            {leg.distanceKm < 1
                              ? `${Math.round(leg.distanceKm * 1000)} m`
                              : `${leg.distanceKm.toFixed(1)} km`}{' '}
                            · ~{leg.walkMinutes} min a piedi
                          </span>
                        </div>
                      )}
                      <div
                        className={`px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                          isSelected ? 'bg-[#F8EAEB]' : 'hover:bg-[#FAF8F4]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectFromList(stop)}
                          className="flex items-start gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <span
                            className="font-mono tabular-nums text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                            style={{ backgroundColor: colors.fill }}
                          >
                            {idx + 1}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-[#1C1917] leading-snug">
                              {stop.nameIt}
                              {stop.stars > 0 && (
                                <span className="text-[#8B1E2B] ml-1" aria-hidden="true">
                                  {stop.stars === 2 ? '★★' : '★'}
                                </span>
                              )}
                            </span>
                            <span className="block text-[11px] text-[#5C554E] truncate">
                              {stop.zone}
                            </span>
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPlace(stop.id)}
                          className="no-print text-[11px] font-semibold text-[#8B1E2B] hover:underline shrink-0 cursor-pointer px-1.5 py-1"
                        >
                          Scheda →
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                places.map((p) => {
                  const num = routeOrderMap.get(p.id) ?? indexMap.get(p.id) ?? 0;
                  const isSelected = selectedPlaceId === p.id;
                  const isMatch = !activePlaceIds || activePlaceIds.has(p.id);
                  const colors = getPinFill(p);

                  return (
                    <div
                      key={p.id}
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                        isSelected ? 'bg-[#F8EAEB]' : 'hover:bg-[#FAF8F4]'
                      } ${isMatch ? '' : 'opacity-45'}`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectFromList(p)}
                        className="flex items-start gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <span
                          className="font-mono tabular-nums text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                          style={{ backgroundColor: colors.fill }}
                        >
                          {num}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[#1C1917] leading-snug">
                            {p.nameIt}
                            {p.stars > 0 && (
                              <span className="text-[#8B1E2B] ml-1" aria-hidden="true">
                                {p.stars === 2 ? '★★' : '★'}
                              </span>
                            )}
                          </span>
                          <span className="block text-[11px] text-[#5C554E] truncate">
                            {p.zone}
                          </span>
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPlace(p.id)}
                        className="no-print text-[11px] font-semibold text-[#8B1E2B] hover:underline shrink-0 cursor-pointer px-1.5 py-1"
                        title={`Apri scheda di ${p.nameIt}`}
                      >
                        Scheda →
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
