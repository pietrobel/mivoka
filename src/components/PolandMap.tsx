import React, { useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { MAP_VIEWBOX, VOIVODATE_SVG_PATHS, projectLonLat } from '../data/polandMapPaths';
import { VOIVODESHIP_BY_ID, VOIVODESHIPS } from '../data/voivodships';
import { CITIES, CITY_BY_ID } from '../data/cities';
import { PLACES, PLACE_BY_ID } from '../data/places';
import { ITINERARIES } from '../data/itineraries';
import { TripDay, ViewRoute } from '../types/guide';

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

type LayerKey = 'cities' | 'unesco' | 'nature' | 'monuments';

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
  const [hoveredVoivId, setHoveredVoivId] = useState<string | null>(null);
  const [hoveredMarker, setHoveredMarker] = useState<{
    titleIt: string;
    titlePl: string;
    subtitle: string;
  } | null>(null);

  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    cities: true,
    unesco: true,
    nature: true,
    monuments: false,
  });

  const [activeItineraryId, setActiveItineraryId] = useState<string>(
    highlightItineraryId || ''
  );
  const [showPersonalRoute, setShowPersonalRoute] = useState<boolean>(
    showPersonalTrip
  );

  const toggleLayer = (key: LayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeVoivodeship = hoveredVoivId
    ? VOIVODESHIP_BY_ID[hoveredVoivId]
    : highlightVoivodeshipId
    ? VOIVODESHIP_BY_ID[highlightVoivodeshipId]
    : null;

  const activeItinerary = useMemo(
    () => ITINERARIES.find((it) => it.id === activeItineraryId) || null,
    [activeItineraryId]
  );

  // Build route points either from selected itinerary or personal trip
  const routePoints = useMemo(() => {
    if (showPersonalRoute && personalTripDays) {
      const pts: { x: number; y: number; label: string; order: number; route: ViewRoute }[] = [];
      let order = 1;
      for (const day of personalTripDays) {
        for (const item of day.items) {
          if (item.type === 'city') {
            const c = CITY_BY_ID[item.id];
            if (c) {
              const [x, y] = projectLonLat(c.lon, c.lat);
              pts.push({
                x,
                y,
                label: c.nameIt,
                order: order++,
                route: { view: 'city', cityId: c.id },
              });
            }
          } else {
            const p = PLACE_BY_ID[item.id];
            if (p) {
              const [x, y] = projectLonLat(p.lon, p.lat);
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
          const city = CITY_BY_ID[stop.cityId];
          if (!city) return null;
          const [x, y] = projectLonLat(city.lon, city.lat);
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
  }, [activeItinerary, personalTripDays, showPersonalRoute]);

  const unescoPlaces = useMemo(
    () => PLACES.filter((p) => Boolean(p.unesco)),
    []
  );
  const naturePlaces = useMemo(
    () =>
      PLACES.filter(
        (p) =>
          p.type === 'parco-nazionale' ||
          p.type === 'parco-paesaggistico' ||
          p.type === 'natura'
      ),
    []
  );
  const historicPlaces = useMemo(
    () =>
      PLACES.filter(
        (p) =>
          !p.unesco &&
          p.type !== 'parco-nazionale' &&
          p.type !== 'parco-paesaggistico' &&
          p.type !== 'natura'
      ),
    []
  );

  return (
    <div
      className={`bg-white border border-[#E2DBD0] rounded-sm overflow-hidden ${
        fitViewport ? 'lg:h-full flex flex-col min-h-0' : ''
      }`}
    >
      {/* Toolbar superiore della mappa */}
      {!compact && (
        <div className="shrink-0 border-b border-[#E2DBD0] bg-[#F7F4EE] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleLayer('cities')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.cities
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              Città e località
            </button>
            <button
              type="button"
              onClick={() => toggleLayer('unesco')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.unesco
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              Siti UNESCO
            </button>
            <button
              type="button"
              onClick={() => toggleLayer('nature')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.nature
                  ? 'bg-[#1F4D36] text-white border-[#1F4D36]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              Parchi e Natura
            </button>
            <button
              type="button"
              onClick={() => toggleLayer('monuments')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                layers.monuments
                  ? 'bg-[#5C4B3B] text-white border-[#5C4B3B]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              Altri Monumenti e Santuari
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
              className="text-xs bg-white border border-[#D8D0C3] rounded-sm px-2.5 py-1.5 text-[#1C1917] max-w-[240px]"
            >
              <option value="">Nessun itinerario evidenziato</option>
              {personalTripDays &&
                personalTripDays.some((d) => d.items.length > 0) && (
                  <option value="__personal__">
                    Il mio viaggio personale
                  </option>
                )}
              {ITINERARIES.map((it) => (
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
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] rounded-sm hover:bg-[#EFEAE0] text-[#1C1917] cursor-pointer"
                title="Torna alla vista generale della Polonia"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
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
            : `grid grid-cols-1 lg:grid-cols-12 items-stretch ${
                fitViewport ? 'flex-1 min-h-0' : ''
              }`
        }
      >
        {/* Area cartografica SVG reale */}
        <div
          className={`${
            embedded ? 'flex-1 min-h-0 p-2' : 'lg:col-span-8 p-3 sm:p-4 min-h-0'
          } relative bg-[#F9F7F2] flex items-center justify-center`}
        >
          <svg
            viewBox={MAP_VIEWBOX}
            className={`w-full ${
              fitViewport ? 'h-full max-h-full' : 'h-auto max-h-[640px]'
            } select-none`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Mappa interattiva dei 16 voivodati della Polonia"
          >
            {/* Sfondo marino Mar Baltico a nord */}
            <rect x="0" y="0" width="800" height="760" fill="#F9F7F2" />
            <text
              x="220"
              y="38"
              fill="#5B7890"
              fontSize="11"
              fontStyle="italic"
              fontFamily="Georgia, serif"
              letterSpacing="3"
            >
              MAR BALTICO (MORZE BAŁTYCKIE)
            </text>

            {/* 16 Voivodati cliccabili */}
            <g>
              {VOIVODESHIPS.map((v) => {
                const geom = VOIVODATE_SVG_PATHS[v.id];
                if (!geom) return null;
                const isHovered = hoveredVoivId === v.id;
                const isHighlighted = highlightVoivodeshipId === v.id;
                const fill = isHighlighted
                  ? '#EBD4D7'
                  : isHovered
                  ? '#EFE4D8'
                  : '#F3EFE6';
                const stroke = isHighlighted || isHovered ? '#8B1E2B' : '#B7AEA0';
                const strokeWidth = isHighlighted || isHovered ? 2 : 1.1;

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

            {/* Etichette dei 16 voivodati */}
            <g className="pointer-events-none">
              {VOIVODESHIPS.map((v) => {
                const geom = VOIVODATE_SVG_PATHS[v.id];
                if (!geom) return null;
                const isActive =
                  hoveredVoivId === v.id || highlightVoivodeshipId === v.id;
                return (
                  <text
                    key={`lbl-${v.id}`}
                    x={geom.labelX}
                    y={geom.labelY}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight={isActive ? '700' : '600'}
                    fill={isActive ? '#6D1520' : '#6A6258'}
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {v.nameIt}
                  </text>
                );
              })}
            </g>

            {/* Percorso itinerario (se attivo) */}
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

            {/* Marker: Altri monumenti e santuari */}
            {layers.monuments &&
              historicPlaces.map((p) => {
                const [x, y] = projectLonLat(p.lon, p.lat);
                return (
                  <g
                    key={`mon-${p.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: p.nameIt,
                        titlePl: p.namePl,
                        subtitle: `${p.zone} · Monumento / Luogo storico`,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ view: 'place', placeId: p.id });
                    }}
                  >
                    <rect
                      x="-3.5"
                      y="-3.5"
                      width="7"
                      height="7"
                      transform="rotate(45)"
                      fill="#5C4B3B"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

            {/* Marker: Parchi nazionali e aree naturali (triangolo verde) */}
            {layers.nature &&
              naturePlaces.map((p) => {
                const [x, y] = projectLonLat(p.lon, p.lat);
                return (
                  <g
                    key={`nat-${p.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: p.nameIt,
                        titlePl: p.namePl,
                        subtitle: 'Parco nazionale / Area naturalistica',
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ view: 'place', placeId: p.id });
                    }}
                  >
                    <polygon
                      points="0,-6 5.5,4 -5.5,4"
                      fill="#1F4D36"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}

            {/* Marker: Siti UNESCO (rombo blu reale/oro) */}
            {layers.unesco &&
              unescoPlaces.map((p) => {
                const [x, y] = projectLonLat(p.lon, p.lat);
                return (
                  <g
                    key={`une-${p.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: p.nameIt,
                        titlePl: p.namePl,
                        subtitle: `Patrimonio UNESCO (${p.unesco?.year})`,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ view: 'place', placeId: p.id });
                    }}
                  >
                    <rect
                      x="-4.5"
                      y="-4.5"
                      width="9"
                      height="9"
                      transform="rotate(45)"
                      fill="#1E3A5F"
                      stroke="#F2D184"
                      strokeWidth="1.3"
                    />
                  </g>
                );
              })}

            {/* Marker: Città e centri principali */}
            {layers.cities &&
              CITIES.map((c) => {
                const [x, y] = projectLonLat(c.lon, c.lat);
                const isMain = Boolean(c.isMajorHub || c.featured);
                return (
                  <g
                    key={`city-${c.id}`}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredMarker({
                        titleIt: c.nameIt,
                        titlePl: c.namePl,
                        subtitle: `${VOIVODESHIP_BY_ID[c.voivodeshipId]?.nameIt || ''} · ${
                          c.featured ? 'Città modello in evidenza' : 'Località'
                        }`,
                      })
                    }
                    onMouseLeave={() => setHoveredMarker(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ view: 'city', cityId: c.id });
                    }}
                  >
                    <circle
                      r={isMain ? 5.2 : 3.5}
                      fill={c.featured ? '#8B1E2B' : isMain ? '#A9323E' : '#FFFFFF'}
                      stroke="#8B1E2B"
                      strokeWidth={isMain ? 1.8 : 1.4}
                    />
                    {isMain && (
                      <text
                        x={7}
                        y={3}
                        fontSize="10"
                        fontWeight="700"
                        fill="#1C1917"
                        stroke="#FAF8F4"
                        strokeWidth="2.6"
                        paintOrder="stroke"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {c.nameIt}
                      </text>
                    )}
                  </g>
                );
              })}

            {/* Tappe numerate dell'itinerario evidenziato */}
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
                <circle
                  r="9"
                  fill="#8B1E2B"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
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
              <div className="min-w-0">
                <span className="font-editorial font-bold text-[#1C1917]">{hoveredMarker.titleIt}</span>
                <span className="text-[#5C554E] ml-2 text-[11px]">{hoveredMarker.subtitle}</span>
              </div>
            ) : activeVoivodeship ? (
              <div className="min-w-0 flex items-center gap-2">
                <span className="font-editorial font-bold text-[#8B1E2B] truncate">
                  {activeVoivodeship.nameIt}
                </span>
                <span className="text-[11px] text-[#5C554E] truncate">
                  · Capoluogo: {activeVoivodeship.capital}
                </span>
              </div>
            ) : (
              <div className="text-[11px] text-[#5C554E] truncate">
                Passa su una regione o clicca su città, UNESCO e parchi per aprire la scheda.
              </div>
            )}
            <div className="flex items-center gap-2 shrink-0 text-[10px] text-[#5C554E]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#8B1E2B] inline-block" /> Città
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-[#1E3A5F] rotate-45 inline-block" /> UNESCO
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-[#1F4D36] inline-block" /> Parchi
              </span>
            </div>
          </div>
        ) : (
          <aside
            className={`lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E2DBD0] bg-white p-4 flex flex-col justify-between gap-4 ${
              fitViewport ? 'lg:h-full lg:overflow-y-auto mivoka-scroll' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8B1E2B] mb-2">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Atlante dei 16 Voivodati</span>
              </div>

              {hoveredMarker ? (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <p className="text-xs text-[#5C554E]">{hoveredMarker.subtitle}</p>
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-1">
                    {hoveredMarker.titleIt}
                  </h3>
                  {hoveredMarker.titlePl !== hoveredMarker.titleIt && (
                    <p className="text-xs text-[#5C554E] mt-0.5">
                      {hoveredMarker.titlePl}
                    </p>
                  )}
                  <p className="text-xs text-[#8B1E2B] mt-2 font-medium">
                    Clicca sul punto per aprire la scheda completa
                  </p>
                </div>
              ) : activeVoivodeship ? (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <p className="text-xs text-[#5C554E]">
                    Voivodato · Capoluogo: {activeVoivodeship.capital}
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-[#1C1917] mt-1">
                    {activeVoivodeship.nameIt}
                  </h3>
                  <p className="text-xs text-[#5C554E] mb-2">
                    {activeVoivodeship.namePl} · {activeVoivodeship.areaKm2.toLocaleString('it-IT')} km²
                  </p>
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
                    Apri la guida del voivodato →
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm">
                  <h3 className="font-editorial text-lg font-semibold text-[#1C1917]">
                    Esplora la cartografia polacca
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C554E] mt-1.5 leading-relaxed">
                    Passa il cursore o tocca una delle sedici regioni per leggerne il profilo; clicca direttamente su un voivodato o su un centro urbano per aprirne la guida editoriale completa.
                  </p>
                </div>
              )}

              {/* Note sull'itinerario attivo */}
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

            {/* Legenda cartografica */}
            <div className="border-t border-[#E2DBD0] pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                Legenda cartografica
              </p>
              <ul className="space-y-1.5 text-xs text-[#292524]">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#8B1E2B] inline-block shrink-0" />
                  <span>Città principali e poli storici</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white border-2 border-[#8B1E2B] inline-block shrink-0" />
                  <span>Località storiche e borghi regionali</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#1E3A5F] border border-[#F2D184] rotate-45 inline-block shrink-0" />
                  <span>Patrimonio Mondiale UNESCO</span>
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="inline-block shrink-0 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[9px] border-b-[#1F4D36]"
                  />
                  <span>Parchi nazionali e aree naturalistiche</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#5C4B3B] rotate-45 inline-block shrink-0" />
                  <span>Castelli, santuari e monumenti</span>
                </li>
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
