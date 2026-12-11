import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  BASEMAP_BY_ID,
  BasemapId,
  CartoConnectionStatus,
  CartoMapError,
  OSM_ATTRIBUTION,
  OSM_STANDARD_TILE_URL,
  getCartoApiKey,
  getCartoProbeTileUrl,
  getCartoRasterTileUrl,
  hasCartoApiKey,
  isCartoWatermarkBuffer,
} from '../config/mapConfig';
import { useOptionalGuide } from '../state/guideStore';
import { City, Place } from '../types/guide';
import { OptimizedRoute } from '../utils/routeOptimizer';

interface LeafletCityMapProps {
  city: City;
  places: Place[];
  scopedPlaces: Place[];
  placeNumbers: Map<string, number>;
  activePlaceIds?: Set<string>;
  selectedPlaceId: string | null;
  activeRoute: OptimizedRoute | null;
  basemapId: BasemapId;
  retryNonce?: number;
  showLabels: boolean;
  isFullscreen: boolean;
  fitTrigger: number;
  flyToPlaceId: string | null;
  compact?: boolean;
  fitViewport?: boolean;
  fitParent?: boolean;
  onSelectPlace: (placeId: string) => void;
  onOpenPlace: (placeId: string) => void;
  onTilesOffline: () => void;
  onCartoError?: (error: CartoMapError | null) => void;
  onCartoStatusChange?: (status: CartoConnectionStatus) => void;
  onEffectiveBasemapChange?: (effectiveId: BasemapId) => void;
  onZoomControlsReady?: (controls: {
    zoomIn: () => void;
    zoomOut: () => void;
    fitBounds: () => void;
  }) => void;
}

function getPinStyle(place: Place): { bg: string; border: string } {
  if (place.unesco && place.stars === 2) {
    return { bg: '#1E3A5F', border: '#F2D184' };
  }
  if (place.unesco) {
    return { bg: '#1E3A5F', border: '#FFFFFF' };
  }
  if (
    place.type === 'parco-nazionale' ||
    place.type === 'parco-paesaggistico' ||
    place.type === 'natura'
  ) {
    return { bg: '#1F4D36', border: '#FFFFFF' };
  }
  if (place.stars === 2) {
    return { bg: '#8B1E2B', border: '#FFFFFF' };
  }
  if (place.stars === 1) {
    return { bg: '#B45309', border: '#FFFFFF' };
  }
  return { bg: '#5C554E', border: '#FFFFFF' };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function LeafletCityMap({
  city,
  places,
  scopedPlaces,
  placeNumbers,
  activePlaceIds,
  selectedPlaceId,
  activeRoute,
  basemapId,
  retryNonce = 0,
  showLabels,
  isFullscreen,
  fitTrigger,
  flyToPlaceId,
  compact = false,
  fitViewport = false,
  fitParent = false,
  onSelectPlace,
  onOpenPlace,
  onTilesOffline,
  onCartoError,
  onCartoStatusChange,
  onEffectiveBasemapChange,
  onZoomControlsReady,
}: LeafletCityMapProps) {
  const guide = useOptionalGuide();
  const cityMapGeometries = guide?.cityMapGeometries;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const landmarksLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());
  const callbacksRef = useRef({
    onSelectPlace,
    onOpenPlace,
    onTilesOffline,
    onCartoError,
    onCartoStatusChange,
    onEffectiveBasemapChange,
  });

  callbacksRef.current = {
    onSelectPlace,
    onOpenPlace,
    onTilesOffline,
    onCartoError,
    onCartoStatusChange,
    onEffectiveBasemapChange,
  };

  // Initialize Leaflet map once per mount
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [city.lat, city.lon],
      zoom: 14,
      minZoom: 9,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      touchZoom: true,
      attributionControl: true,
    });

    map.attributionControl.setPrefix(false);
    L.control.scale({ imperial: false, metric: true, position: 'bottomleft' }).addTo(map);

    const routeGroup = L.layerGroup().addTo(map);
    const landmarksGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    routeLayerRef.current = routeGroup;
    landmarksLayerRef.current = landmarksGroup;
    markersLayerRef.current = markersGroup;

    // Handle popup button clicks cleanly via delegated click on container
    const handleContainerClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('[data-open-place-id]') as HTMLElement | null;
      if (btn) {
        const pid = btn.getAttribute('data-open-place-id');
        if (pid) callbacksRef.current.onOpenPlace(pid);
      }
    };
    el.addEventListener('click', handleContainerClick);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(el);

    onZoomControlsReady?.({
      zoomIn: () => map.zoomIn(),
      zoomOut: () => map.zoomOut(),
      fitBounds: () => {
        const pts = (scopedPlaces.length > 0 ? scopedPlaces : places).map(
          (p) => [p.lat, p.lon] as [number, number]
        );
        if (pts.length > 1) {
          map.fitBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 16 });
        } else if (pts.length === 1) {
          map.setView(pts[0], 15);
        }
      },
    });

    return () => {
      resizeObserver.disconnect();
      el.removeEventListener('click', handleContainerClick);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routeLayerRef.current = null;
      landmarksLayerRef.current = null;
      markersLayerRef.current = null;
      markerMapRef.current.clear();
    };
  }, []);

  // Switch basemap dynamically without remounting the map or altering markers/routes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    let cancelled = false;
    const probeController = new AbortController();

    const clearCurrentTileLayer = () => {
      if (tileLayerRef.current) {
        if (map.hasLayer(tileLayerRef.current)) {
          map.removeLayer(tileLayerRef.current);
        }
        tileLayerRef.current = null;
      }
      map.eachLayer((layer) => {
        if (layer instanceof L.TileLayer) {
          map.removeLayer(layer);
        }
      });
    };

    const attachOsmLayer = () => {
      if (cancelled) return;
      clearCurrentTileLayer();
      let osmErrors = 0;
      let osmOfflineTriggered = false;

      const osmLayer = L.tileLayer(OSM_STANDARD_TILE_URL, {
        maxZoom: 19,
        maxNativeZoom: 19,
        attribution: OSM_ATTRIBUTION,
        updateWhenIdle: true,
        keepBuffer: 2,
      });

      osmLayer.on('tileload', () => {
        osmErrors = 0;
      });

      osmLayer.on('tileerror', () => {
        if (cancelled || osmOfflineTriggered) return;
        osmErrors += 1;
        if (osmErrors >= 4) {
          osmOfflineTriggered = true;
          if (map.hasLayer(osmLayer)) {
            map.removeLayer(osmLayer);
          }
          callbacksRef.current.onTilesOffline();
        }
      });

      osmLayer.addTo(map);
      tileLayerRef.current = osmLayer;
      callbacksRef.current.onEffectiveBasemapChange?.('osm-standard');
    };

    const selectedOption = BASEMAP_BY_ID[basemapId];

    if (selectedOption.provider === 'osm') {
      callbacksRef.current.onCartoError?.(null);
      callbacksRef.current.onCartoStatusChange?.(
        hasCartoApiKey() ? 'not-requested' : 'missing-key'
      );
      attachOsmLayer();
    } else {
      const apiKey = getCartoApiKey();
      const cartoStyle = selectedOption.cartoStyle || 'voyager';

      if (!apiKey) {
        // Nessuna chiave configurata: non genera richieste CARTO fallite e attiva OpenStreetMap Standard
        attachOsmLayer();
        callbacksRef.current.onCartoStatusChange?.('missing-key');
        callbacksRef.current.onCartoError?.({
          kind: 'missing-key',
          message:
            'Cartografia CARTO non disponibile (chiave API assente). È stato attivato OpenStreetMap Standard.',
        });
      } else {
        clearCurrentTileLayer();
        callbacksRef.current.onCartoError?.(null);
        callbacksRef.current.onCartoStatusChange?.('checking');
        callbacksRef.current.onEffectiveBasemapChange?.(basemapId);

        let tileErrors = 0;
        let handledFailure = false;

        const cartoLayer = L.tileLayer(getCartoRasterTileUrl(cartoStyle, apiKey), {
          maxZoom: 19,
          maxNativeZoom: 19,
          attribution: selectedOption.attribution,
          updateWhenIdle: true,
          keepBuffer: 2,
        });

        const triggerFallback = (
          status: CartoConnectionStatus,
          error: CartoMapError
        ) => {
          if (cancelled || handledFailure) return;
          handledFailure = true;
          probeController.abort();
          clearCurrentTileLayer();
          attachOsmLayer();
          callbacksRef.current.onCartoStatusChange?.(status);
          callbacksRef.current.onCartoError?.(error);
        };

        cartoLayer.on('tileload', () => {
          tileErrors = 0;
        });

        cartoLayer.on('tileerror', () => {
          if (cancelled || handledFailure) return;
          tileErrors += 1;
          if (tileErrors < 3) return;
          const isOffline =
            typeof navigator !== 'undefined' && navigator.onLine === false;
          triggerFallback(isOffline ? 'fallback-network' : 'fallback-service', {
            kind: isOffline ? 'network' : 'service',
            message: isOffline
              ? 'Connessione di rete assente durante il caricamento di CARTO. È stato attivato OpenStreetMap Standard.'
              : 'Cartografia CARTO temporaneamente non disponibile. È stato attivato OpenStreetMap Standard.',
          });
        });

        cartoLayer.addTo(map);
        tileLayerRef.current = cartoLayer;

        // Singola verifica diagnostica: intercetta 401/403/429/5xx, errori rete
        // e anche l'eventuale tessera segnaposto HTTP 200 "API KEY REQUIRED".
        const probeUrl = getCartoProbeTileUrl(cartoStyle, apiKey);
        fetch(probeUrl, {
          method: 'GET',
          cache: 'no-store',
          signal: probeController.signal,
        })
          .then(async (res) => {
            if (cancelled || handledFailure) return;
            if (res.status === 401 || res.status === 403) {
              triggerFallback('fallback-auth', {
                kind: 'auth',
                httpStatus: res.status,
                message:
                  'Cartografia CARTO non autorizzata: verifica la chiave VITE_CARTO_API_KEY. È stato attivato OpenStreetMap Standard.',
              });
              return;
            }
            if (res.status === 429 || res.status >= 500 || !res.ok) {
              triggerFallback('fallback-service', {
                kind: 'service',
                httpStatus: res.status,
                message:
                  'Cartografia CARTO temporaneamente non disponibile. È stato attivato OpenStreetMap Standard.',
              });
              return;
            }
            const buf = await res.arrayBuffer();
            if (cancelled || handledFailure) return;
            const isWatermark = await isCartoWatermarkBuffer(buf);
            if (cancelled || handledFailure) return;
            if (isWatermark) {
              triggerFallback('fallback-auth', {
                kind: 'auth',
                httpStatus: res.status,
                message:
                  'Cartografia CARTO non autorizzata (chiave non riconosciuta o non abilitata per questo dominio). È stato attivato OpenStreetMap Standard.',
              });
              return;
            }
            callbacksRef.current.onCartoStatusChange?.('connected');
          })
          .catch(() => {
            if (cancelled || handledFailure || probeController.signal.aborted) return;
            const isOffline =
              typeof navigator !== 'undefined' && navigator.onLine === false;
            triggerFallback(isOffline ? 'fallback-network' : 'fallback-service', {
              kind: isOffline ? 'network' : 'service',
              message: isOffline
                ? 'Connessione di rete assente durante la verifica CARTO. È stato attivato OpenStreetMap Standard.'
                : 'Cartografia CARTO non raggiungibile. È stato attivato OpenStreetMap Standard.',
            });
          });
      }
    }

    return () => {
      cancelled = true;
      probeController.abort();
      clearCurrentTileLayer();
    };
  }, [basemapId, retryNonce]);

  // Re-bind zoom controls when scopedPlaces or places change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    onZoomControlsReady?.({
      zoomIn: () => map.zoomIn(),
      zoomOut: () => map.zoomOut(),
      fitBounds: () => {
        const pts = (scopedPlaces.length > 0 ? scopedPlaces : places).map(
          (p) => [p.lat, p.lon] as [number, number]
        );
        if (pts.length > 1) {
          map.fitBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 16 });
        } else if (pts.length === 1) {
          map.setView(pts[0], 15);
        }
      },
    });
  }, [onZoomControlsReady, places, scopedPlaces]);

  // Fit bounds when city, scope, or explicit fitTrigger changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const runFit = () => {
      map.invalidateSize({ animate: false });
      const pts = (scopedPlaces.length > 0 ? scopedPlaces : places).map(
        (p) => [p.lat, p.lon] as [number, number]
      );
      if (pts.length > 1) {
        map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 16 });
      } else if (pts.length === 1) {
        map.setView(pts[0], 15);
      } else {
        map.setView([city.lat, city.lon], 14);
      }
    };
    runFit();
    const raf = window.requestAnimationFrame(runFit);
    return () => window.cancelAnimationFrame(raf);
  }, [city.id, city.lat, city.lon, fitTrigger, places, scopedPlaces]);

  // Invalidate size when fullscreen toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const t = window.setTimeout(() => {
      map.invalidateSize({ animate: false });
    }, 60);
    return () => window.clearTimeout(t);
  }, [isFullscreen]);

  // Render reference landmarks (stations & squares)
  useEffect(() => {
    const group = landmarksLayerRef.current;
    if (!group) return;
    group.clearLayers();

    const geom = cityMapGeometries?.[city.id];
    if (!geom?.landmarks) return;

    for (const lm of geom.landmarks) {
      if (lm.kind !== 'station') continue;
      const icon = L.divIcon({
        className: 'mivoka-station-marker',
        html: `<div style="display:inline-flex;align-items:center;gap:4px;background:#1C1917;color:#FAF8F4;border:1.5px solid #FFFFFF;border-radius:3px;padding:2px 6px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.3);transform:translate(-50%,-50%);">
          <span>FS</span><span>${escapeHtml(lm.name)}</span>
        </div>`,
        iconSize: [0, 0],
      });
      L.marker([lm.lat, lm.lon], { icon, interactive: false, zIndexOffset: -50 }).addTo(
        group
      );
    }
  }, [city.id, cityMapGeometries]);

  // Render optimized pedestrian route (OSRM street-snapped or 2-opt fallback)
  useEffect(() => {
    const group = routeLayerRef.current;
    if (!group) return;
    group.clearLayers();

    if (!activeRoute || activeRoute.stops.length < 2) return;

    const coords: [number, number][] =
      activeRoute.osrmGeometry && activeRoute.osrmGeometry.length >= 2
        ? activeRoute.osrmGeometry
        : activeRoute.stops.map((s) => [s.lat, s.lon]);

    // Crisp white casing for contrast on street maps
    L.polyline(coords, {
      color: '#FFFFFF',
      weight: 6.5,
      opacity: 0.9,
      lineJoin: 'round',
      lineCap: 'round',
    }).addTo(group);

    // Primary crimson walking path
    L.polyline(coords, {
      color: '#8B1E2B',
      weight: 3.6,
      opacity: 0.92,
      dashArray: activeRoute.isStreetSnapped ? undefined : '8 6',
      lineJoin: 'round',
      lineCap: 'round',
    }).addTo(group);
  }, [activeRoute]);

  // Render numbered place markers
  useEffect(() => {
    const group = markersLayerRef.current;
    if (!group) return;
    group.clearLayers();
    markerMapRef.current.clear();

    const routeOrderMap = new Map<string, number>();
    if (activeRoute) {
      activeRoute.stops.forEach((s, idx) => routeOrderMap.set(s.id, idx + 1));
    }

    for (const p of places) {
      const isSelected = selectedPlaceId === p.id;
      const isMatch = !activePlaceIds || activePlaceIds.has(p.id);
      const routeNum = routeOrderMap.get(p.id);
      const displayNum = routeNum ?? placeNumbers.get(p.id) ?? 0;
      const { bg, border } = getPinStyle(p);
      const size = isSelected ? 30 : p.stars === 2 ? 26 : 22;
      const opacity = isMatch ? 1 : 0.3;

      const labelHtml =
        (showLabels && isMatch && (p.stars >= 1 || routeNum !== undefined)) || isSelected
          ? `<div style="position:absolute;left:${size + 5}px;top:50%;transform:translateY(-50%);background:rgba(250,248,244,0.94);color:#1C1917;border:1px solid #D8D0C3;border-radius:2px;padding:1px 5px;font-size:11px;font-weight:${
              isSelected ? '700' : '600'
            };white-space:nowrap;box-shadow:0 1px 2px rgba(0,0,0,0.12);pointer-events:none;">${escapeHtml(
              p.nameIt.length > 28 ? `${p.nameIt.slice(0, 27)}…` : p.nameIt
            )}</div>`
          : '';

      const ringStyle = isSelected
        ? 'box-shadow:0 0 0 3px rgba(139,30,43,0.38), 0 2px 6px rgba(0,0,0,0.35);'
        : 'box-shadow:0 1px 4px rgba(0,0,0,0.32);';

      const icon = L.divIcon({
        className: 'mivoka-place-marker',
        html: `<div style="position:relative;opacity:${opacity};transform:translate(-50%,-50%);cursor:pointer;">
          <div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};border:2px solid ${border};color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:${
          displayNum >= 10 ? '10px' : '11px'
        };font-weight:700;${ringStyle}">
            ${displayNum}
          </div>
          ${labelHtml}
        </div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker([p.lat, p.lon], {
        icon,
        zIndexOffset: isSelected ? 900 : p.stars === 2 ? 400 : 100,
      });

      const starsText = p.stars === 2 ? '★★ ' : p.stars === 1 ? '★ ' : '';
      const popupHtml = `
        <div style="font-family:system-ui,-apple-system,sans-serif;min-width:190px;max-width:250px;">
          <div style="font-size:11px;color:#5C554E;margin-bottom:2px;">${escapeHtml(p.zone)}</div>
          <div style="font-family:Georgia,serif;font-weight:700;font-size:14px;color:#1C1917;line-height:1.25;">
            <span style="color:#8B1E2B;">${starsText}</span>${escapeHtml(p.nameIt)}
          </div>
          <div style="font-size:11px;color:#5C554E;margin-top:2px;">${escapeHtml(p.namePl)}</div>
          <button type="button" data-open-place-id="${escapeHtml(p.id)}"
            style="margin-top:8px;display:inline-block;background:#8B1E2B;color:#FFFFFF;border:none;border-radius:2px;padding:4px 9px;font-size:11px;font-weight:600;cursor:pointer;">
            Apri scheda completa →
          </button>
        </div>
      `;
      marker.bindPopup(popupHtml, { offset: [0, -10] });

      marker.on('click', () => {
        callbacksRef.current.onSelectPlace(p.id);
      });

      marker.addTo(group);
      markerMapRef.current.set(p.id, marker);
    }
  }, [activePlaceIds, activeRoute, placeNumbers, places, selectedPlaceId, showLabels]);

  // Smooth flyTo when clicking an item in the sidebar list
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !flyToPlaceId) return;
    const p = places.find((x) => x.id === flyToPlaceId);
    if (!p) return;
    const targetZoom = Math.max(map.getZoom(), compact ? 15 : 15);
    map.flyTo([p.lat, p.lon], targetZoom, { duration: 0.45 });
    const marker = markerMapRef.current.get(p.id);
    if (marker && !compact) {
      window.setTimeout(() => marker.openPopup(), 260);
    }
  }, [compact, flyToPlaceId, places]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate z-0 w-full ${
        fitParent
          ? 'h-full min-h-0'
          : isFullscreen || fitViewport
          ? 'h-[48dvh] md:h-full min-h-[17.5rem]'
          : 'h-[52dvh] sm:h-[58dvh] min-h-[18rem]'
      } bg-[#EAE4D7]`}
      aria-label={`Stradario interattivo di ${city.nameIt}`}
    />
  );
}
