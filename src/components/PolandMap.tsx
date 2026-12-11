import React, { useEffect, useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { projectCountryLonLat, useGuide } from '../state/guideStore';
import { TripDay, ViewRoute } from '../types/guide';
import { PolishNameInline } from './PolishNameBadge';

interface PolandMapProps {
  onNavigate: (route: ViewRoute) => void;
  highlightVoivodeshipId?: string;
  highlightItineraryId?: string;
  personalTripDays?: TripDay[];
  showPersonalTrip?: boolean;
  compact?: boolean;
  fitViewport?: boolean;
  embedded?: boolean;
}

type LayerKey = 'capitals' | 'towns' | 'landmarks';

interface MapDotConfig {
  id: string;
  label: string;
  showLabel: boolean;
  placement: {
    dx: number;
    dy: number;
    anchor: 'start' | 'end' | 'middle';
  };
  titleIt: string;
  titlePl: string;
  subtitle: string;
  lon: number;
  lat: number;
  route: ViewRoute;
}

export function PolandMap({
  onNavigate,
  highlightVoivodeshipId,
  highlightItineraryId,
  personalTripDays,
  showPersonalTrip = false,
  compact = false,
  fitViewport = false,
  embedded = false,
}: PolandMapProps) {
  const {
    activeCountry,
    voivodeships,
    voivodeshipById,
    cityById,
    placeById,
    itineraries,
    mapData,
  } = useGuide();

  const [hoveredVoivId, setHoveredVoivId] = useState<string | null>(null);
  const [hoveredMarker, setHoveredMarker] = useState<{
    titleIt: string;
    titlePl: string;
    subtitle: string;
  } | null>(null);

  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    capitals: true,
    towns: true,
    landmarks: true,
  });

  const [activeItineraryId, setActiveItineraryId] = useState<string>(
    highlightItineraryId || ''
  );
  const [showPersonalRoute, setShowPersonalRoute] = useState<boolean>(
    showPersonalTrip
  );

  useEffect(() => {
    setHoveredVoivId(null);
    setHoveredMarker(null);
    setActiveItineraryId(highlightItineraryId || '');
    setShowPersonalRoute(showPersonalTrip);
  }, [activeCountry.id, highlightItineraryId, showPersonalTrip]);

  const toggleLayer = (key: LayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeVoivodeship = hoveredVoivId
    ? voivodeshipById[hoveredVoivId]
    : highlightVoivodeshipId
    ? voivodeshipById[highlightVoivodeshipId]
    : null;

  const activeItinerary = useMemo(
    () => itineraries.find((it) => it.id === activeItineraryId) || null,
    [itineraries, activeItineraryId]
  );

  const capitalDots = useMemo<MapDotConfig[]>(() => {
    if (!mapData) return [];
    const out: MapDotConfig[] = [];
    for (const spec of mapData.capitals) {
      const city = cityById[spec.id];
      if (!city) continue;
      out.push({
        id: city.id,
        label: spec.shortLabel || city.nameIt,
        showLabel: true,
        placement: spec.placement,
        titleIt: city.nameIt,
        titlePl: city.namePl,
        subtitle: `${voivodeshipById[city.voivodeshipId]?.nameIt || ''} · Capoluogo`,
        lon: city.lon,
        lat: city.lat,
        route: { view: 'city', cityId: city.id },
      });
    }
    return out;
  }, [mapData, cityById, voivodeshipById]);

  const townDots = useMemo<MapDotConfig[]>(() => {
    if (!mapData) return [];
    const out: MapDotConfig[] = [];
    for (const spec of mapData.towns) {
      const city = cityById[spec.id];
      if (!city) continue;
      out.push({
        id: city.id,
        label: spec.shortLabel || city.nameIt,
        showLabel: true,
        placement: spec.placement,
        titleIt: city.nameIt,
        titlePl: city.namePl,
        subtitle: `${voivodeshipById[city.voivodeshipId]?.nameIt || ''} · Città o borgo`,
        lon: city.lon,
        lat: city.lat,
        route: { view: 'city', cityId: city.id },
      });
    }
    return out;
  }, [mapData, cityById, voivodeshipById]);

  const landmarkDots = useMemo<MapDotConfig[]>(() => {
    if (!mapData) return [];
    const out: MapDotConfig[] = [];
    for (const spec of mapData.landmarks) {
      const place = placeById[spec.id];
      if (!place) continue;
      out.push({
        id: spec.id,
        label: spec.label,
        showLabel: true,
        placement: spec.placement,
        titleIt: spec.label,
        titlePl: place.namePl,
        subtitle: spec.subtitle,
        lon: place.lon,
        lat: place.lat,
        route: spec.cityRouteId
          ? { view: 'city', cityId: spec.cityRouteId }
          : { view: 'place', placeId: place.id },
      });
    }
    return out;
  }, [mapData, placeById]);

  const routePoints = useMemo(() => {
    if (!mapData) return [];
    if (showPersonalRoute && personalTripDays) {
      const pts: { x: number; y: number; label: string; order: number; route: ViewRoute }[] = [];
      let order = 1;
      for (const day of personalTripDays) {
        for (const item of day.items) {
          if (item.type === 'city') {
            const c = cityById[item.id];
            if (c) {
              const [x, y] = projectCountryLonLat(mapData.projection, c.lon, c.lat);
              pts.push({
                x,
                y,
                label: c.nameIt,
                order: order++,
                route: { view: 'city', cityId: c.id },
              });
            }
          } else {
            const p = placeById[item.id];
            if (p) {
              const [x, y] = projectCountryLonLat(mapData.projection, p.lon, p.lat);
              pts.push({
                x,
                y,
                label: p.nameIt,
                order: order++,
                route: { view: 'place', placeId: p.id },
              });
            }
          }
        }
      }
      return pts;
    }

    if (activeItinerary) {
      return activeItinerary.stops
        .map((stop) => {
          const city = cityById[stop.cityId];
          if (!city) return null;
          const [x, y] = projectCountryLonLat(mapData.projection, city.lon, city.lat);
          return {
            x,
            y,
            label: city.nameIt,
            order: stop.order,
            route: { view: 'city', cityId: city.id } as ViewRoute,
          };
        })
        .filter((v): v is NonNullable<typeof v> => v !== null);
    }
    return [];
  }, [mapData, activeItinerary, personalTripDays, showPersonalRoute, cityById, placeById]);

  if (!mapData) {
    return null;
  }

  const regionsLabel = `${voivodeships.length} ${
    activeCountry.regionUnitPlural.charAt(0).toUpperCase() +
    activeCountry.regionUnitPlural.slice(1)
  }`;

  return (
    <div
      className={`bg-white border border-[#E2DBD0] rounded-sm overflow-hidden ${
        fitViewport ? 'md:h-full flex flex-col min-h-0' : ''
      }`}
    >
      {/* Toolbar superiore della mappa */}
      {!compact && (
        <div className="shrink-0 border-b border-[#E2DBD0] bg-[#F7F4EE] px-[0.75rem] sm:px-[1rem] py-[0.625rem] flex flex-wrap items-center justify-between gap-[0.625rem]">
          {/* Selettore semplificato smartphone verticale */}
          <div className="w-full sm:hidden grid grid-cols-1 gap-[0.5rem]">
            <label htmlFor="mobile-voiv-select" className="sr-only">
              Scegli un {activeCountry.regionUnitSingular}
            </label>
            <select
              id="mobile-voiv-select"
              value={highlightVoivodeshipId || ''}
              onChange={(e) => {
                if (e.target.value) {
                  onNavigate({ view: 'voivodeship', voivodeshipId: e.target.value });
                }
              }}
              className="touch-target w-full text-[0.875rem] bg-white border border-[#D8D0C3] rounded-sm px-[0.75rem] py-[0.5rem] text-[#1C1917] font-medium"
            >
              <option value="">
                Scegli uno dei {voivodeships.length} {activeCountry.regionUnitPlural}…
              </option>
              {voivodeships.map((v, i) => (
                <option key={v.id} value={v.id}>
                  {String(i + 1).padStart(2, '0')}. {v.nameIt} ({v.capital})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-[0.375rem]">
            <button
              type="button"
              onClick={() => toggleLayer('capitals')}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1.5 px-[0.75rem] py-[0.375rem] text-[0.75rem] font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.capitals
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full inline-block ${
                  layers.capitals ? 'bg-white' : 'bg-[#8B1E2B]'
                }`}
              />
              <span>Capoluoghi ({capitalDots.length})</span>
            </button>

            <button
              type="button"
              onClick={() => toggleLayer('towns')}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1.5 px-[0.75rem] py-[0.375rem] text-[0.75rem] font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.towns
                  ? 'bg-[#292524] text-white border-[#292524]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full border inline-block ${
                  layers.towns
                    ? 'bg-white border-white'
                    : 'bg-white border-[#8B1E2B]'
                }`}
              />
              <span>Altre città e borghi ({townDots.length})</span>
            </button>

            <button
              type="button"
              onClick={() => toggleLayer('landmarks')}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-1.5 px-[0.75rem] py-[0.375rem] text-[0.75rem] font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.landmarks
                  ? 'bg-[#B4720E] text-white border-[#B4720E]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full inline-block ${
                  layers.landmarks ? 'bg-white' : 'bg-[#C98617]'
                }`}
              />
              <span>Siti turistici ({landmarkDots.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-[0.5rem]">
            <label htmlFor="map-itinerary-select" className="sr-only">
              Evidenzia itinerario sulla mappa
            </label>
            <select
              id="map-itinerary-select"
              value={showPersonalRoute ? '__personal__' : activeItineraryId}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '__personal__') {
                  setShowPersonalRoute(true);
                  setActiveItineraryId('');
                } else {
                  setShowPersonalRoute(false);
                  setActiveItineraryId(val);
                }
              }}
              className="touch-target lg:min-h-[2rem] text-[0.75rem] bg-white border border-[#D8D0C3] rounded-sm px-[0.625rem] py-[0.375rem] text-[#1C1917] max-w-[15rem]"
            >
              <option value="">Nessun itinerario evidenziato</option>
              {personalTripDays &&
                personalTripDays.some((d) => d.items.length > 0) && (
                  <option value="__personal__">Il mio viaggio personale</option>
                )}
              {itineraries.map((it) => (
                <option key={it.id} value={it.id}>
                  {it.title}
                </option>
              ))}
            </select>

            {(activeItineraryId || showPersonalRoute || highlightVoivodeshipId) && (
              <button
                type="button"
                onClick={() => {
                  setActiveItineraryId('');
                  setShowPersonalRoute(false);
                  if (highlightVoivodeshipId) {
                    onNavigate({ view: 'map' });
                  }
                }}
                className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.375rem] text-[0.75rem] font-medium bg-white border border-[#D8D0C3] rounded-sm hover:bg-[#EFEAE0] text-[#1C1917] cursor-pointer"
                title={`Torna alla vista generale della ${activeCountry.nameIt}`}
              >
                <RotateCcw className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                <span>Mappa generale</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div
        className={
          embedded
            ? 'flex-1 min-h-0 flex flex-col'
            : `grid grid-cols-1 md:grid-cols-12 items-stretch ${
                fitViewport ? 'flex-1 min-h-0' : ''
              }`
        }
      >
        {/* Area cartografica SVG */}
        <div
          className={`${
            embedded ? 'flex-1 min-h-0 p-[0.5rem]' : 'md:col-span-8 p-[0.75rem] sm:p-[1rem] min-h-0'
          } relative bg-[#F9F7F2] flex items-center justify-center`}
        >
          <svg
            viewBox={mapData.viewBox}
            className={`w-full ${
              fitViewport ? 'h-full max-h-full' : 'h-auto max-h-[65dvh]'
            } select-none`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={mapData.mapAriaLabel}
          >
            <rect x="0" y="0" width="800" height="760" fill="#F9F7F2" />

            {/* Mari e acque */}
            {mapData.seaAreas.map((sea) => (
              <g key={sea.id}>
                <text
                  x={sea.labelX}
                  y={sea.labelY}
                  fill="#5B7890"
                  fontSize="10.5"
                  fontStyle="italic"
                  fontFamily="Georgia, serif"
                  letterSpacing="2.4"
                >
                  {sea.label}
                </text>
              </g>
            ))}

            {/* Confini vicini discreti */}
            {mapData.neighborLabels.map((nb, idx) => (
              <text
                key={`nb-${idx}`}
                x={nb.x}
                y={nb.y}
                transform={nb.rotate ? `rotate(${nb.rotate} ${nb.x} ${nb.y})` : undefined}
                fill="#A3998C"
                fontSize="8.5"
                fontStyle="italic"
                fontFamily="Georgia, serif"
                letterSpacing="1.4"
                textAnchor="middle"
                className="pointer-events-none"
              >
                {nb.label}
              </text>
            ))}

            {/* Regioni cliccabili */}
            <g>
              {voivodeships.map((v) => {
                const geom = mapData.regionPaths[v.id];
                if (!geom) return null;
                const isHovered = hoveredVoivId === v.id;
                const isHighlighted = highlightVoivodeshipId === v.id;
                const fill = isHighlighted
                  ? '#EBD4D7'
                  : isHovered
                  ? '#EFE4D8'
                  : '#F3EFE6';
                const stroke = isHighlighted || isHovered ? '#8B1E2B' : '#BDB4A6';
                const strokeWidth = isHighlighted || isHovered ? 2 : 1.05;

                return (
                  <path
                    key={v.id}
                    d={geom.path}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-colors duration-150"
                    onMouseEnter={() => setHoveredVoivId(v.id)}
                    onMouseLeave={() => setHoveredVoivId(null)}
                    onClick={() => onNavigate({ view: 'voivodeship', voivodeshipId: v.id })}
                  >
                    <title>{`${v.nameIt} (${v.namePl})`}</title>
                  </path>
                );
              })}
            </g>

            {/* Etichette discrete delle regioni */}
            <g className="pointer-events-none">
              {voivodeships.map((v) => {
                const geom = mapData.regionPaths[v.id];
                if (!geom) return null;
                const pos = mapData.regionLabelPositions[v.id] || {
                  x: geom.labelX,
                  y: geom.labelY,
                };
                const isActive =
                  hoveredVoivId === v.id || highlightVoivodeshipId === v.id;
                return (
                  <text
                    key={`lbl-${v.id}`}
                    x={pos.x}
                    y={pos.y}
                    textAnchor="middle"
                    fontSize="7.6"
                    letterSpacing="0.35"
                    fontWeight={isActive ? '700' : '600'}
                    fill={isActive ? '#6D1520' : '#8A8175'}
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {v.nameIt.toUpperCase()}
                  </text>
                );
              })}
            </g>

            {/* Percorso itinerario */}
            {routePoints.length > 1 && (
              <polyline
                points={routePoints.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#8B1E2B"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Livello 1: Altre città e borghi */}
            {layers.towns &&
              townDots.map((dot) => {
                const [x, y] = projectCountryLonLat(mapData.projection, dot.lon, dot.lat);
                const needsLeader = Math.hypot(dot.placement.dx, dot.placement.dy) >= 12;
                return (
                  <g
                    key={`town-${dot.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: dot.titleIt,
                        titlePl: dot.titlePl,
                        subtitle: dot.subtitle,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(dot.route);
                    }}
                  >
                    <title>{`${dot.titleIt} (${dot.titlePl}) — ${dot.subtitle}`}</title>
                    {needsLeader && (
                      <line
                        x1={0}
                        y1={0}
                        x2={dot.placement.dx * 0.75}
                        y2={dot.placement.dy - 2.5}
                        stroke="#8B1E2B"
                        strokeOpacity={0.45}
                        strokeWidth={0.8}
                      />
                    )}
                    <circle r={3.3} fill="#FFFFFF" stroke="#8B1E2B" strokeWidth={1.4} />
                    <text
                      x={dot.placement.dx}
                      y={dot.placement.dy}
                      textAnchor={dot.placement.anchor}
                      fontSize="8.3"
                      fontWeight="600"
                      fill="#3D3732"
                      stroke="#FAF8F4"
                      strokeWidth="2.4"
                      paintOrder="stroke"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {dot.label}
                    </text>
                  </g>
                );
              })}

            {/* Livello 2: Siti turistici */}
            {layers.landmarks &&
              landmarkDots.map((dot) => {
                const [x, y] = projectCountryLonLat(mapData.projection, dot.lon, dot.lat);
                const needsLeader = Math.hypot(dot.placement.dx, dot.placement.dy) >= 12;
                return (
                  <g
                    key={`site-${dot.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: dot.titleIt,
                        titlePl: dot.titlePl,
                        subtitle: dot.subtitle,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(dot.route);
                    }}
                  >
                    <title>{`${dot.titleIt} (${dot.titlePl}) — ${dot.subtitle}`}</title>
                    {needsLeader && (
                      <line
                        x1={0}
                        y1={0}
                        x2={dot.placement.dx * 0.75}
                        y2={dot.placement.dy - 3}
                        stroke="#B4720E"
                        strokeOpacity={0.5}
                        strokeWidth={0.8}
                      />
                    )}
                    <circle r={4.3} fill="#C98617" stroke="#FFFFFF" strokeWidth={1.5} />
                    <text
                      x={dot.placement.dx}
                      y={dot.placement.dy}
                      textAnchor={dot.placement.anchor}
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#6B4405"
                      stroke="#FAF8F4"
                      strokeWidth="2.6"
                      paintOrder="stroke"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {dot.label}
                    </text>
                  </g>
                );
              })}

            {/* Livello 3: Capoluoghi e grandi città */}
            {layers.capitals &&
              capitalDots.map((dot) => {
                const [x, y] = projectCountryLonLat(mapData.projection, dot.lon, dot.lat);
                return (
                  <g
                    key={`cap-${dot.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: dot.titleIt,
                        titlePl: dot.titlePl,
                        subtitle: dot.subtitle,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(dot.route);
                    }}
                  >
                    <title>{`${dot.titleIt} — ${dot.subtitle}`}</title>
                    <circle r={5.1} fill="#8B1E2B" stroke="#FFFFFF" strokeWidth={1.7} />
                    <text
                      x={dot.placement.dx}
                      y={dot.placement.dy}
                      textAnchor={dot.placement.anchor}
                      fontSize="9.8"
                      fontWeight="700"
                      fill="#1C1917"
                      stroke="#FAF8F4"
                      strokeWidth="2.8"
                      paintOrder="stroke"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {dot.label}
                    </text>
                  </g>
                );
              })}

            {/* Tappe numerate */}
            {routePoints.map((pt, idx) => (
              <g
                key={`rt-${pt.order}-${idx}`}
                transform={`translate(${pt.x}, ${pt.y})`}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(pt.route);
                }}
              >
                <circle r="9" fill="#8B1E2B" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  textAnchor="middle"
                  y="3.5"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#FFFFFF"
                  fontFamily="system-ui, sans-serif"
                >
                  {pt.order}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Pannello laterale informativo & Legenda */}
        {embedded ? (
          <div className="shrink-0 border-t border-[#E2DBD0] bg-white px-3 py-2 flex items-center justify-between gap-3 text-xs">
            {hoveredMarker ? (
              <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-editorial font-bold text-[#1C1917]">
                  {hoveredMarker.titleIt}
                </span>
                <PolishNameInline
                  namePl={hoveredMarker.titlePl}
                  nameIt={hoveredMarker.titleIt}
                  size="xs"
                />
                <span className="text-[#5C554E] text-[11px]">
                  · {hoveredMarker.subtitle}
                </span>
              </div>
            ) : activeVoivodeship ? (
              <div className="min-w-0 flex items-center gap-2">
                <span className="font-editorial font-bold text-[#8B1E2B] truncate">
                  {activeVoivodeship.nameIt}
                </span>
                <PolishNameInline
                  namePl={activeVoivodeship.namePl}
                  nameIt={activeVoivodeship.nameIt}
                  size="xs"
                />
                <span className="text-[11px] text-[#5C554E] truncate">
                  · Capoluogo: {activeVoivodeship.capital}
                </span>
              </div>
            ) : (
              <div className="text-[11px] text-[#5C554E] truncate">
                Clicca su {activeCountry.regionUnitSingular}, città o sito turistico per aprire la scheda.
              </div>
            )}
            <div className="flex items-center gap-2.5 shrink-0 text-[10px] text-[#5C554E]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B1E2B] inline-block" /> Capoluoghi
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white border-[1.5px] border-[#8B1E2B] inline-block" /> Città
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C98617] inline-block" /> Siti
              </span>
            </div>
          </div>
        ) : (
          <aside
            className={`md:col-span-4 border-t md:border-t-0 md:border-l border-[#E2DBD0] bg-white p-[1rem] flex flex-col justify-between gap-[1rem] ${
              fitViewport ? 'md:h-full md:overflow-y-auto mivoka-scroll' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8B1E2B] mb-2">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Atlante dei {regionsLabel}</span>
              </div>

              {hoveredMarker ? (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <p className="text-xs text-[#5C554E]">{hoveredMarker.subtitle}</p>
                  <div className="flex flex-wrap items-baseline gap-2 mt-1">
                    <h3 className="font-editorial text-lg font-bold text-[#1C1917]">
                      {hoveredMarker.titleIt}
                    </h3>
                    <PolishNameInline
                      namePl={hoveredMarker.titlePl}
                      nameIt={hoveredMarker.titleIt}
                      size="xs"
                    />
                  </div>
                  <p className="text-xs text-[#8B1E2B] mt-2 font-medium">
                    Clicca sul punto per aprire la scheda completa
                  </p>
                </div>
              ) : activeVoivodeship ? (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <p className="text-xs text-[#5C554E]">
                    {activeCountry.regionUnitSingular.charAt(0).toUpperCase() +
                      activeCountry.regionUnitSingular.slice(1)}{' '}
                    · Capoluogo: {activeVoivodeship.capital} ·{' '}
                    {activeVoivodeship.areaKm2.toLocaleString('it-IT')} km²
                  </p>
                  <div className="flex flex-wrap items-baseline gap-2 mt-1 mb-2">
                    <h3 className="font-editorial text-xl font-bold text-[#1C1917]">
                      {activeVoivodeship.nameIt}
                    </h3>
                    <PolishNameInline
                      namePl={activeVoivodeship.namePl}
                      nameIt={activeVoivodeship.nameIt}
                      size="xs"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {activeVoivodeship.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        view: 'voivodeship',
                        voivodeshipId: activeVoivodeship.id,
                      })
                    }
                    className="mt-2.5 text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    Apri la guida regionale →
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <h3 className="font-editorial text-lg font-semibold text-[#1C1917]">
                    Esplora città, borghi e siti celebri
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C554E] mt-1.5 leading-relaxed">
                    Passa su un {activeCountry.regionUnitSingular} o su qualsiasi località per
                    vederne i dettagli; clicca su capoluoghi, borghi storici e luoghi simbolici
                    della {activeCountry.nameIt} per aprire la scheda dedicata.
                  </p>
                </div>
              )}

              {(activeItinerary || showPersonalRoute) && routePoints.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[#E2DBD0]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                    {showPersonalRoute
                      ? 'Tappe del tuo viaggio personale'
                      : activeItinerary?.title}
                  </p>
                  <ol className="mt-2 space-y-1 text-xs text-[#292524]">
                    {routePoints.map((pt, i) => (
                      <li key={`legend-pt-${i}`} className="flex items-start gap-2">
                        <span className="font-mono tabular-nums font-bold text-[#8B1E2B] shrink-0">
                          {pt.order}.
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(pt.route)}
                          className="text-left hover:text-[#8B1E2B] hover:underline cursor-pointer"
                        >
                          {pt.label}
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2DBD0] pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                Legenda della mappa
              </p>
              <ul className="space-y-2 text-xs text-[#292524]">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#8B1E2B] border border-white shadow-xs inline-block shrink-0" />
                  <span>Capoluoghi dei {regionsLabel} e grandi città</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white border-2 border-[#8B1E2B] inline-block shrink-0" />
                  <span>Altre città storiche, stazioni e borghi</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#C98617] border border-white shadow-xs inline-block shrink-0" />
                  <span>Monumenti simbolici, siti UNESCO e parchi</span>
                </li>
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
