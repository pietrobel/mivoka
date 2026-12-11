import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Crosshair,
  Globe,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Tag,
  WifiOff,
  X,
} from 'lucide-react';
import {
  BASEMAP_BY_ID,
  BASEMAP_OPTIONS,
  BasemapId,
  OSM_ATTRIBUTION,
  OSM_STANDARD_TILE_URL,
  getCartoApiKey,
  getCartoProbeTileUrl,
  getCartoRasterTileUrl,
  isCartoWatermarkBuffer,
  readStoredBasemap,
  writeStoredBasemap,
} from '../config/mapConfig';
import { projectCountryLonLat, useOptionalGuide } from '../state/guideStore';
import { IOS_FULLSCREEN_HINT, useFullscreen } from '../hooks/useFullscreen';

export interface PolandMapMarker {
  id: string;
  lat: number;
  lon: number;
  title: string;
  subtitle?: string;
  badgeText?: string;
  labelNumber?: string | number;
  variant: 'unesco-cultural' | 'unesco-natural' | 'stop' | 'place';
  isHighlighted?: boolean;
  actionLabel?: string;
  cityActionLabel?: string;
  onSelect?: () => void;
  onAction?: () => void;
  onCityAction?: () => void;
}

export interface PolandMapLegendItem {
  color: string;
  border?: string;
  label: string;
}

interface PolandLocationsMapProps {
  title: string;
  subtitle?: string;
  markers: PolandMapMarker[];
  polyline?: [number, number][];
  focusMarkerIds?: string[];
  autoFocusKey?: string;
  focusTrigger?: number;
  accentColor?: 'blue' | 'crimson' | 'forest';
  heightClass?: string;
  legendItems?: PolandMapLegendItem[];
  className?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getMarkerPalette(marker: PolandMapMarker): {
  bg: string;
  border: string;
  ringRgba: string;
} {
  if (marker.variant === 'unesco-natural') {
    return {
      bg: '#1F4D36',
      border: marker.isHighlighted ? '#F2D184' : '#FFFFFF',
      ringRgba: 'rgba(31, 77, 54, 0.35)',
    };
  }
  if (marker.variant === 'unesco-cultural') {
    return {
      bg: '#1E3A5F',
      border: marker.isHighlighted ? '#F2D184' : '#FFFFFF',
      ringRgba: 'rgba(30, 58, 95, 0.36)',
    };
  }
  if (marker.variant === 'stop') {
    return {
      bg: '#8B1E2B',
      border: marker.isHighlighted ? '#F2D184' : '#FFFFFF',
      ringRgba: 'rgba(139, 30, 43, 0.38)',
    };
  }
  return {
    bg: marker.isHighlighted ? '#B45309' : '#292524',
    border: marker.isHighlighted ? '#F2D184' : '#FFFFFF',
    ringRgba: 'rgba(180, 83, 9, 0.32)',
  };
}

export function PolandLocationsMap({
  title,
  subtitle,
  markers,
  polyline,
  focusMarkerIds,
  autoFocusKey,
  focusTrigger = 0,
  accentColor = 'crimson',
  heightClass = 'h-[16rem] sm:h-[19rem]',
  legendItems,
  className = '',
}: PolandLocationsMapProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerInstanceMapRef = useRef<Map<string, L.Marker>>(new Map());
  const guide = useOptionalGuide();
  const mapData = guide?.mapData || null;
  const markersRef = useRef<PolandMapMarker[]>(markers);
  markersRef.current = markers;

  const [basemapId, setBasemapId] = useState<BasemapId>(() => readStoredBasemap());
  const [effectiveBasemapId, setEffectiveBasemapId] = useState<BasemapId>(() =>
    readStoredBasemap()
  );
  const [mapEngine, setMapEngine] = useState<'street' | 'offline'>('street');
  const [showLabels, setShowLabels] = useState(false);
  const [activeOfflineMarkerId, setActiveOfflineMarkerId] = useState<string | null>(
    null
  );
  const [cssFullscreen, setCssFullscreen] = useState(false);

  const {
    isFullscreen: nativeFullscreen,
    fallbackHintVisible,
    toggleFullscreen,
    dismissHint,
  } = useFullscreen(wrapperRef);

  const isFullscreen = nativeFullscreen || cssFullscreen;

  const handleToggleFullscreen = useCallback(async () => {
    if (cssFullscreen && !nativeFullscreen) {
      setCssFullscreen(false);
      return;
    }
    const isIosLike =
      typeof navigator !== 'undefined' &&
      /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIosLike || typeof document === 'undefined' || !document.fullscreenEnabled) {
      setCssFullscreen((v) => !v);
      return;
    }
    await toggleFullscreen();
  }, [cssFullscreen, nativeFullscreen, toggleFullscreen]);

  const handleSelectBasemap = (nextId: BasemapId) => {
    setBasemapId(nextId);
    setEffectiveBasemapId(nextId);
    writeStoredBasemap(nextId);
    setMapEngine('street');
  };

  const fitBoundsToMarkers = useCallback(
    (targetIds?: string[]) => {
      const map = mapRef.current;
      if (!map) return;
      const source =
        targetIds && targetIds.length > 0
          ? markersRef.current.filter((m) => targetIds.includes(m.id))
          : markersRef.current;
      const list = source.length > 0 ? source : markersRef.current;
      if (list.length === 0) {
        const defCenter = mapData?.defaultCenter || [52.0, 19.3];
        const defZoom = mapData?.defaultZoom || 6;
        map.setView(defCenter, defZoom);
        return;
      }
      if (list.length === 1) {
        const targetZoom = list[0].variant === 'place' ? 12 : 10;
        map.flyTo([list[0].lat, list[0].lon], targetZoom, { duration: 0.45 });
        return;
      }
      const bounds = L.latLngBounds(list.map((m) => [m.lat, m.lon] as [number, number]));
      map.fitBounds(bounds, {
        padding: [36, 36],
        maxZoom: targetIds && targetIds.length > 0 ? 13 : 11,
      });
    },
    [mapData]
  );

  // Initialize Leaflet map
  useEffect(() => {
    if (mapEngine !== 'street') return;
    const el = mapContainerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: mapData?.defaultCenter || [52.05, 19.25],
      zoom: mapData?.defaultZoom || 6,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      touchZoom: true,
      attributionControl: true,
    });

    map.attributionControl.setPrefix(false);
    L.control
      .scale({ imperial: false, metric: true, position: 'bottomleft' })
      .addTo(map);

    const routeGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    routeLayerRef.current = routeGroup;
    markersLayerRef.current = markersGroup;

    const handleContainerClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const actionBtn = target?.closest('[data-marker-action-id]') as HTMLElement | null;
      if (actionBtn) {
        const id = actionBtn.getAttribute('data-marker-action-id');
        const found = markersRef.current.find((m) => m.id === id);
        found?.onAction?.();
        return;
      }
      const cityBtn = target?.closest('[data-marker-city-action-id]') as HTMLElement | null;
      if (cityBtn) {
        const id = cityBtn.getAttribute('data-marker-city-action-id');
        const found = markersRef.current.find((m) => m.id === id);
        found?.onCityAction?.();
      }
    };
    el.addEventListener('click', handleContainerClick);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      el.removeEventListener('click', handleContainerClick);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routeLayerRef.current = null;
      markersLayerRef.current = null;
      markerInstanceMapRef.current.clear();
    };
  }, [mapEngine]);

  // Basemap switching & silent CARTO -> OSM -> offline fallback
  useEffect(() => {
    if (mapEngine !== 'street') return;
    const map = mapRef.current;
    if (!map) return;

    let cancelled = false;
    const probeController = new AbortController();

    const clearTileLayer = () => {
      if (tileLayerRef.current && map.hasLayer(tileLayerRef.current)) {
        map.removeLayer(tileLayerRef.current);
      }
      tileLayerRef.current = null;
      map.eachLayer((layer) => {
        if (layer instanceof L.TileLayer) {
          map.removeLayer(layer);
        }
      });
    };

    const attachOsmLayer = () => {
      if (cancelled) return;
      clearTileLayer();
      let osmErrors = 0;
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
        if (cancelled) return;
        osmErrors += 1;
        if (osmErrors >= 5) {
          setMapEngine('offline');
        }
      });
      osmLayer.addTo(map);
      tileLayerRef.current = osmLayer;
      setEffectiveBasemapId('osm-standard');
    };

    const selectedOption = BASEMAP_BY_ID[basemapId];
    if (selectedOption.provider === 'osm') {
      attachOsmLayer();
    } else {
      const apiKey = getCartoApiKey();
      const cartoStyle = selectedOption.cartoStyle || 'voyager';
      if (!apiKey) {
        attachOsmLayer();
      } else {
        clearTileLayer();
        setEffectiveBasemapId(basemapId);
        let tileErrors = 0;
        let fellBack = false;

        const cartoLayer = L.tileLayer(getCartoRasterTileUrl(cartoStyle, apiKey), {
          maxZoom: 19,
          maxNativeZoom: 19,
          attribution: selectedOption.attribution,
          updateWhenIdle: true,
          keepBuffer: 2,
        });

        const fallbackToOsm = () => {
          if (cancelled || fellBack) return;
          fellBack = true;
          probeController.abort();
          attachOsmLayer();
        };

        cartoLayer.on('tileload', () => {
          tileErrors = 0;
        });
        cartoLayer.on('tileerror', () => {
          tileErrors += 1;
          if (tileErrors >= 3) fallbackToOsm();
        });
        cartoLayer.addTo(map);
        tileLayerRef.current = cartoLayer;

        fetch(getCartoProbeTileUrl(cartoStyle, apiKey), {
          method: 'GET',
          cache: 'no-store',
          signal: probeController.signal,
        })
          .then(async (res) => {
            if (cancelled || fellBack) return;
            if (!res.ok) {
              fallbackToOsm();
              return;
            }
            const buf = await res.arrayBuffer();
            if (cancelled || fellBack) return;
            if (await isCartoWatermarkBuffer(buf)) {
              fallbackToOsm();
            }
          })
          .catch(() => {
            if (!cancelled && !fellBack && !probeController.signal.aborted) {
              fallbackToOsm();
            }
          });
      }
    }

    return () => {
      cancelled = true;
      probeController.abort();
      clearTileLayer();
    };
  }, [basemapId, mapEngine]);

  // Fit all markers on initial mount or autoFocusKey change
  useEffect(() => {
    if (mapEngine !== 'street') return;
    fitBoundsToMarkers();
  }, [autoFocusKey, fitBoundsToMarkers, mapEngine]);

  // Focus selection when focusTrigger changes explicitly
  useEffect(() => {
    if (mapEngine !== 'street' || focusTrigger === 0) return;
    fitBoundsToMarkers(focusMarkerIds);
  }, [fitBoundsToMarkers, focusMarkerIds, focusTrigger, mapEngine]);

  // Re-invalidate Leaflet layout after fullscreen state toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const t = window.setTimeout(() => {
      map.invalidateSize({ animate: false });
    }, 80);
    return () => window.clearTimeout(t);
  }, [isFullscreen]);

  // Render route polyline
  useEffect(() => {
    const group = routeLayerRef.current;
    if (!group) return;
    group.clearLayers();
    if (!polyline || polyline.length < 2) return;

    L.polyline(polyline, {
      color: '#FFFFFF',
      weight: 6,
      opacity: 0.9,
      lineJoin: 'round',
      lineCap: 'round',
    }).addTo(group);

    L.polyline(polyline, {
      color: '#8B1E2B',
      weight: 3.2,
      opacity: 0.92,
      dashArray: '8 6',
      lineJoin: 'round',
      lineCap: 'round',
    }).addTo(group);
  }, [polyline]);

  // Render markers
  useEffect(() => {
    const group = markersLayerRef.current;
    if (!group) return;
    group.clearLayers();
    markerInstanceMapRef.current.clear();

    const anyHighlighted = markers.some((m) => m.isHighlighted);

    for (const m of markers) {
      const palette = getMarkerPalette(m);
      const isHighlight = Boolean(m.isHighlighted);
      const isStop = m.variant === 'stop';
      const sizeRem = isHighlight
        ? isStop
          ? 1.85
          : 1.65
        : isStop
        ? 1.55
        : 1.25;
      const opacity = !anyHighlighted || isHighlight ? 1 : 0.72;
      const displayLabel =
        m.labelNumber !== undefined
          ? String(m.labelNumber)
          : isStop
          ? '•'
          : '';

      const ringCss = isHighlight
        ? `box-shadow:0 0 0 0.22rem ${palette.ringRgba}, 0 2px 6px rgba(0,0,0,0.34);`
        : 'box-shadow:0 1px 4px rgba(0,0,0,0.3);';

      const textLabelHtml =
        showLabels || isHighlight
          ? `<div style="position:absolute;left:calc(${sizeRem}rem + 0.35rem);top:50%;transform:translateY(-50%);background:rgba(250,248,244,0.95);color:#1C1917;border:1px solid #D8D0C3;border-radius:0.15rem;padding:0.08rem 0.35rem;font-size:0.68rem;font-weight:${
              isHighlight ? '700' : '600'
            };white-space:nowrap;box-shadow:0 1px 2px rgba(0,0,0,0.12);pointer-events:none;">${escapeHtml(
              m.title.length > 26 ? `${m.title.slice(0, 25)}…` : m.title
            )}</div>`
          : '';

      const icon = L.divIcon({
        className: 'mivoka-poland-marker',
        html: `<div style="position:relative;opacity:${opacity};transform:translate(-50%,-50%);cursor:pointer;">
          <div style="width:${sizeRem}rem;height:${sizeRem}rem;border-radius:9999px;background:${palette.bg};border:2px solid ${palette.border};color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:${
          displayLabel.length > 1 ? '0.62rem' : '0.7rem'
        };font-weight:700;${ringCss}">
            ${displayLabel || '<span style="width:0.35rem;height:0.35rem;border-radius:9999px;background:#FFFFFF;"></span>'}
          </div>
          ${textLabelHtml}
        </div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker([m.lat, m.lon], {
        icon,
        zIndexOffset: isHighlight ? 800 : isStop ? 350 : 120,
      });

      const actionBtnHtml = m.actionLabel
        ? `<button type="button" data-marker-action-id="${escapeHtml(m.id)}"
            style="display:inline-block;background:${
              accentColor === 'blue' ? '#1E3A5F' : '#8B1E2B'
            };color:#FFFFFF;border:none;border-radius:0.15rem;padding:0.28rem 0.58rem;font-size:0.7rem;font-weight:600;cursor:pointer;">
            ${escapeHtml(m.actionLabel)}
          </button>`
        : '';

      const cityBtnHtml = m.cityActionLabel
        ? `<button type="button" data-marker-city-action-id="${escapeHtml(m.id)}"
            style="display:inline-block;background:#FAF8F4;color:#1C1917;border:1px solid #D8D0C3;border-radius:0.15rem;padding:0.25rem 0.55rem;font-size:0.7rem;font-weight:600;cursor:pointer;">
            ${escapeHtml(m.cityActionLabel)}
          </button>`
        : '';

      const popupHtml = `
        <div style="font-family:system-ui,-apple-system,sans-serif;min-width:11.5rem;max-width:16rem;">
          ${
            m.subtitle
              ? `<div style="font-size:0.68rem;color:#5C554E;margin-bottom:0.15rem;">${escapeHtml(
                  m.subtitle
                )}</div>`
              : ''
          }
          <div style="font-family:Georgia,serif;font-weight:700;font-size:0.88rem;color:#1C1917;line-height:1.25;">
            ${escapeHtml(m.title)}
          </div>
          ${
            m.badgeText
              ? `<div style="font-size:0.7rem;color:#5C554E;margin-top:0.2rem;">${escapeHtml(
                  m.badgeText
                )}</div>`
              : ''
          }
          ${
            actionBtnHtml || cityBtnHtml
              ? `<div style="margin-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.35rem;">${actionBtnHtml}${cityBtnHtml}</div>`
              : ''
          }
        </div>
      `;

      marker.bindPopup(popupHtml, { offset: [0, -8] });
      marker.on('click', () => {
        m.onSelect?.();
      });
      marker.addTo(group);
      markerInstanceMapRef.current.set(m.id, marker);
    }
  }, [accentColor, markers, showLabels]);

  const offlineProjectedMarkers = useMemo(
    () =>
      mapData
        ? markers.map((m) => {
            const [x, y] = projectCountryLonLat(mapData.projection, m.lon, m.lat);
            return { marker: m, x, y };
          })
        : [],
    [markers, mapData]
  );

  const offlinePolylinePoints = useMemo(() => {
    if (!mapData || !polyline || polyline.length < 2) return '';
    return polyline
      .map(([lat, lon]) => {
        const [x, y] = projectCountryLonLat(mapData.projection, lon, lat);
        return `${x},${y}`;
      })
      .join(' ');
  }, [polyline, mapData]);

  const activeOfflineMarker =
    markers.find((m) => m.id === activeOfflineMarkerId) || null;

  const accentBorder =
    accentColor === 'blue'
      ? 'border-[#CED9E5]'
      : accentColor === 'forest'
      ? 'border-[#D3DFD6]'
      : 'border-[#E2DBD0]';
  const accentPill =
    accentColor === 'blue'
      ? 'bg-[#1E3A5F]'
      : accentColor === 'forest'
      ? 'bg-[#1F4D36]'
      : 'bg-[#8B1E2B]';
  const accentText =
    accentColor === 'blue'
      ? 'text-[#1E3A5F]'
      : accentColor === 'forest'
      ? 'text-[#1F4D36]'
      : 'text-[#8B1E2B]';

  return (
    <section
      ref={wrapperRef}
      aria-label={title}
      className={`${
        isFullscreen
          ? 'fixed inset-0 z-[100] mivoka-reader-shell bg-white flex flex-col overflow-hidden'
          : `bg-white border ${accentBorder} rounded-sm overflow-hidden flex flex-col`
      } ${className}`}
    >
      {/* Intestazione + barra strumenti */}
      <div className="border-b border-[#E2DBD0] bg-[#F7F4EE] px-3 sm:px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Globe
              className={`w-3.5 h-3.5 shrink-0 ${accentText}`}
              aria-hidden="true"
            />
            <h3 className="font-editorial text-sm sm:text-base font-bold text-[#1C1917] truncate">
              {title}
            </h3>
          </div>
          {subtitle && (
            <p className="text-[11px] text-[#5C554E] truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Motore: Stradario / Offline */}
          <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setMapEngine('street')}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                mapEngine === 'street'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#292524] hover:bg-[#EFEAE0]'
              }`}
            >
              <MapIcon className="w-3 h-3" aria-hidden="true" />
              <span>Stradario</span>
            </button>
            <button
              type="button"
              onClick={() => setMapEngine('offline')}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                mapEngine === 'offline'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#292524] hover:bg-[#EFEAE0]'
              }`}
            >
              <WifiOff className="w-3 h-3" aria-hidden="true" />
              <span>Offline</span>
            </button>
          </div>

          {mapEngine === 'street' && (
            <>
              <select
                aria-label="Sfondo cartografico"
                value={effectiveBasemapId}
                onChange={(e) => handleSelectBasemap(e.target.value as BasemapId)}
                className="touch-target lg:min-h-[2rem] text-[11px] bg-white border border-[#D8D0C3] rounded-sm px-2 py-1 font-medium text-[#1C1917] cursor-pointer"
              >
                {BASEMAP_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.shortLabel}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                aria-pressed={showLabels}
                className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-sm border transition-colors cursor-pointer ${
                  showLabels
                    ? `${accentPill} border-transparent text-white`
                    : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#EFEAE0]'
                }`}
                title="Mostra o nascondi le etichette sulla mappa"
              >
                <Tag className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Nomi</span>
              </button>

              {focusMarkerIds && focusMarkerIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => fitBoundsToMarkers(focusMarkerIds)}
                  className="touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-sm border border-[#D8D0C3] bg-white text-[#292524] hover:bg-[#EFEAE0] cursor-pointer"
                  title="Inquadra la selezione corrente"
                >
                  <Crosshair className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden md:inline">Inquadra</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => fitBoundsToMarkers()}
                className="touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-sm border border-[#D8D0C3] bg-white text-[#292524] hover:bg-[#EFEAE0] cursor-pointer"
                title="Mostra tutta la mappa"
              >
                <span>Tutta la mappa</span>
              </button>

              <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomIn()}
                  aria-label="Aumenta zoom"
                  className="touch-target lg:min-h-[2rem] px-2 py-1 text-[#292524] hover:bg-[#EFEAE0] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomOut()}
                  aria-label="Riduci zoom"
                  className="touch-target lg:min-h-[2rem] px-2 py-1 text-[#292524] border-l border-[#D8D0C3] hover:bg-[#EFEAE0] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Esci da schermo intero' : 'Apri mappa a schermo intero'}
            className="touch-target lg:min-h-[2rem] inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-sm border border-[#D8D0C3] bg-white text-[#292524] hover:bg-[#EFEAE0] cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {fallbackHintVisible && (
        <div className="px-3 py-1.5 bg-[#FFFDF7] border-b border-[#E2DBD0] flex items-center justify-between gap-2 text-xs text-[#5C554E]">
          <span>{IOS_FULLSCREEN_HINT}</span>
          <button
            type="button"
            onClick={dismissHint}
            aria-label="Chiudi avviso"
            className="p-1 text-[#5C554E] hover:text-[#1C1917] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Area cartografica */}
      <div
        className={`relative ${
          isFullscreen ? 'flex-1 min-h-0' : heightClass
        } w-full bg-[#EAE4D7]`}
      >
        {mapEngine === 'street' ? (
          <div
            ref={mapContainerRef}
            className="relative isolate z-0 w-full h-full"
            aria-label={title}
          />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center bg-[#F4EFE4] p-2">
            <svg
              viewBox={mapData?.viewBox || '0 0 800 760'}
              className="w-full h-full max-h-full select-none"
              role="img"
              aria-label={`${title} (mappa vettoriale offline)`}
            >
              {mapData &&
                Object.entries(mapData.regionPaths).map(([vid, geom]) => (
                  <path
                    key={vid}
                    d={geom.path}
                    fill="#FAF8F4"
                    stroke="#C9BFAC"
                    strokeWidth={1.25}
                  />
                ))}
              {offlinePolylinePoints && (
                <polyline
                  points={offlinePolylinePoints}
                  fill="none"
                  stroke="#8B1E2B"
                  strokeWidth={2.6}
                  strokeDasharray="6 4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}
              {offlineProjectedMarkers.map(({ marker, x, y }) => {
                const pal = getMarkerPalette(marker);
                const r = marker.isHighlighted ? 9.5 : marker.variant === 'stop' ? 7.5 : 5.5;
                return (
                  <g
                    key={marker.id}
                    transform={`translate(${x},${y})`}
                    onClick={() => {
                      marker.onSelect?.();
                      setActiveOfflineMarkerId(marker.id);
                    }}
                    className="cursor-pointer"
                  >
                    {marker.isHighlighted && (
                      <circle r={r + 4} fill="none" stroke={pal.border} strokeWidth={2} />
                    )}
                    <circle
                      r={r}
                      fill={pal.bg}
                      stroke={pal.border}
                      strokeWidth={1.6}
                    />
                    {marker.labelNumber !== undefined && (
                      <text
                        y={3}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={8.5}
                        fontWeight={700}
                        fontFamily="ui-monospace, monospace"
                      >
                        {marker.labelNumber}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {activeOfflineMarker && (
              <div className="absolute bottom-2 left-2 right-2 sm:left-auto sm:right-3 sm:max-w-xs bg-white border border-[#D8D0C3] rounded-sm p-2.5 shadow-sm flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {activeOfflineMarker.subtitle && (
                    <div className="text-[10px] text-[#5C554E] truncate">
                      {activeOfflineMarker.subtitle}
                    </div>
                  )}
                  <div className="font-editorial font-bold text-sm text-[#1C1917] leading-tight">
                    {activeOfflineMarker.title}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeOfflineMarker.actionLabel && activeOfflineMarker.onAction && (
                      <button
                        type="button"
                        onClick={activeOfflineMarker.onAction}
                        className={`px-2 py-1 text-[11px] font-semibold text-white rounded-sm ${accentPill} cursor-pointer`}
                      >
                        {activeOfflineMarker.actionLabel}
                      </button>
                    )}
                    {activeOfflineMarker.cityActionLabel &&
                      activeOfflineMarker.onCityAction && (
                        <button
                          type="button"
                          onClick={activeOfflineMarker.onCityAction}
                          className="px-2 py-1 text-[11px] font-semibold text-[#1C1917] bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm cursor-pointer"
                        >
                          {activeOfflineMarker.cityActionLabel}
                        </button>
                      )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveOfflineMarkerId(null)}
                  aria-label="Chiudi scheda punto"
                  className="p-1 text-[#5C554E] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Legenda compatta */}
      {legendItems && legendItems.length > 0 && (
        <div className="border-t border-[#E2DBD0] bg-[#FAF8F4] px-3 py-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#433E39] shrink-0">
          {legendItems.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 border"
                style={{
                  backgroundColor: item.color,
                  borderColor: item.border || '#FFFFFF',
                }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
