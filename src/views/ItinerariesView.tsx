import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Compass,
  Crosshair,
  Map as MapIcon,
  Plus,
  Printer,
  Route,
  Train,
} from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { Itinerary, ViewRoute } from '../types/guide';
import { StarBadge, UnescoInsignia } from '../components/EditorialBadges';
import {
  PolandLocationsMap,
  PolandMapMarker,
} from '../components/PolandLocationsMap';
import { PolishNameInline } from '../components/PolishNameBadge';

interface ItinerariesViewProps {
  initialItineraryId?: string;
  onNavigate: (route: ViewRoute) => void;
  onImportItinerary: (itinerary: Itinerary) => void;
}

export function ItinerariesView({
  initialItineraryId,
  onNavigate,
  onImportItinerary,
}: ItinerariesViewProps) {
  const { activeCountry, itineraries, cityById, placeById, voivodeshipById } =
    useGuide();
  const [selectedId, setSelectedId] = useState<string>(
    initialItineraryId || itineraries[0]?.id || ''
  );
  const [importedId, setImportedId] = useState<string | null>(null);
  const [focusedStopOrder, setFocusedStopOrder] = useState<number | null>(null);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [mobileShowDetail, setMobileShowDetail] = useState(
    Boolean(initialItineraryId)
  );
  const detailPaneRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedId(initialItineraryId || itineraries[0]?.id || '');
    setImportedId(null);
    setFocusedStopOrder(null);
    setMobileShowDetail(Boolean(initialItineraryId));
  }, [activeCountry.id, initialItineraryId, itineraries]);

  const activeItinerary =
    itineraries.find((it) => it.id === selectedId) || itineraries[0];

  const handleImport = () => {
    if (!activeItinerary) return;
    onImportItinerary(activeItinerary);
    setImportedId(activeItinerary.id);
  };

  const handleFocusStop = (stopOrder: number) => {
    setFocusedStopOrder(stopOrder);
    setFocusTrigger((t) => t + 1);
  };

  const { mapMarkers, routePolyline, focusMarkerIds, citedPlacesCount } = useMemo(() => {
    const markers: PolandMapMarker[] = [];
    const polyline: [number, number][] = [];
    const stopCoords: Array<{ lat: number; lon: number }> = [];
    const seenPlaceStopOrders = new Map<string, number[]>();

    if (!activeItinerary) {
      return {
        mapMarkers: markers,
        routePolyline: polyline,
        focusMarkerIds: undefined,
        citedPlacesCount: 0,
      };
    }

    for (const stop of activeItinerary.stops) {
      const city = cityById[stop.cityId];
      if (city) {
        polyline.push([city.lat, city.lon]);
        stopCoords.push({ lat: city.lat, lon: city.lon });
        const voiv = voivodeshipById[city.voivodeshipId];
        markers.push({
          id: `stop-${stop.order}-${city.id}`,
          lat: city.lat,
          lon: city.lon,
          title: `${String(stop.order).padStart(2, '0')}. ${stop.title}`,
          subtitle: `${city.nameIt} (${city.namePl}) · ${stop.visitTime}`,
          badgeText: voiv
            ? `${activeCountry.regionUnitSingular}: ${voiv.nameIt}`
            : stop.geographicNote,
          labelNumber: String(stop.order).padStart(2, '0'),
          variant: 'stop',
          isHighlighted: focusedStopOrder === stop.order,
          actionLabel: `Scheda ${city.nameIt} →`,
          onSelect: () => setFocusedStopOrder(stop.order),
          onAction: () => onNavigate({ view: 'city', cityId: city.id }),
        });
      }

      for (const pid of stop.placeIds || []) {
        const list = seenPlaceStopOrders.get(pid) || [];
        list.push(stop.order);
        seenPlaceStopOrders.set(pid, list);
      }
    }

    let placeCount = 0;
    for (const [pid, orders] of seenPlaceStopOrders.entries()) {
      const place = placeById[pid];
      if (!place) continue;
      placeCount += 1;
      const city = cityById[place.cityId];
      const primaryOrder = orders[0];
      const overlapsStop = stopCoords.some(
        (sc) =>
          Math.abs(sc.lat - place.lat) < 0.001 &&
          Math.abs(sc.lon - place.lon) < 0.001
      );
      const starsText =
        place.stars === 2 ? '★★ Da non perdere' : place.stars === 1 ? '★ Consigliato' : '';
      const badgeParts = [starsText, place.unesco ? 'UNESCO' : ''].filter(Boolean);

      markers.push({
        id: place.id,
        lat: overlapsStop ? place.lat + 0.0025 : place.lat,
        lon: overlapsStop ? place.lon + 0.003 : place.lon,
        title: place.nameIt,
        subtitle: `Tappa ${orders
          .map((o) => String(o).padStart(2, '0'))
          .join(', ')}${city ? ` · ${city.nameIt}` : ''}`,
        badgeText: badgeParts.join(' · ') || undefined,
        variant: 'place',
        isHighlighted:
          focusedStopOrder !== null && orders.includes(focusedStopOrder),
        actionLabel: 'Apri scheda →',
        onSelect: () => setFocusedStopOrder(primaryOrder),
        onAction: () => onNavigate({ view: 'place', placeId: place.id }),
      });
    }

    const activeStop =
      focusedStopOrder !== null
        ? activeItinerary.stops.find((s) => s.order === focusedStopOrder)
        : undefined;
    const focusIds = activeStop
      ? [`stop-${activeStop.order}-${activeStop.cityId}`, ...(activeStop.placeIds || [])]
      : undefined;

    return {
      mapMarkers: markers,
      routePolyline: polyline,
      focusMarkerIds: focusIds,
      citedPlacesCount: placeCount,
    };
  }, [
    activeItinerary,
    focusedStopOrder,
    cityById,
    placeById,
    voivodeshipById,
    activeCountry.regionUnitSingular,
    onNavigate,
  ]);

  if (!activeItinerary) {
    return (
      <div className="py-12 text-center text-sm text-[#5C554E]">
        Nessun itinerario disponibile per questa guida.
      </div>
    );
  }

  return (
    <div className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto">
      {/* Intestazione stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Itinerario di Viaggio · {activeCountry.nameIt}</span>
          <span>
            {activeItinerary.title} · {activeItinerary.durationDays} giorni
          </span>
        </div>
      </div>

      <header className="shrink-0 no-print bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            <Route className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Percorsi tematici curati ({itineraries.length})</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Itinerari di Viaggio · {activeCountry.nameIt}
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            {itineraries.length} itinerari strutturati per durata e collegamenti reali su ferrovia o strada, importabili in Il mio viaggio.
          </p>
        </div>
      </header>

      {/* Selettore rapido mobile/tablet tra Elenco itinerari e Scheda+Mappa */}
      <div className="no-print lg:hidden flex items-center justify-between gap-2 bg-white border border-[#E2DBD0] rounded-sm p-1.5">
        <button
          type="button"
          onClick={() => setMobileShowDetail(false)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
            !mobileShowDetail
              ? 'bg-[#8B1E2B] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Elenco itinerari ({itineraries.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileShowDetail(true)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer truncate ${
            mobileShowDetail
              ? 'bg-[#8B1E2B] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Scheda &amp; Mappa
        </button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch print:block">
        {/* Elenco degli itinerari (sidebar) */}
        <nav
          aria-label="Elenco degli itinerari tematici"
          className={`no-print lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1 ${
            mobileShowDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          {itineraries.map((it, idx) => {
            const isActive = it.id === activeItinerary.id;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  setSelectedId(it.id);
                  setImportedId(null);
                  setFocusedStopOrder(null);
                  setMobileShowDetail(true);
                  requestAnimationFrame(() => {
                    detailPaneRef.current?.scrollTo({ top: 0, behavior: 'auto' });
                    if (window.innerWidth < 1024) {
                      document.querySelector('main')?.scrollTo({ top: 0, behavior: 'auto' });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  });
                }}
                className={`w-full text-left p-3.5 rounded-sm border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#8B1E2B]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#8B1E2B] truncate">
                    {String(idx + 1).padStart(2, '0')} · {it.theme}
                  </span>
                  <span className="tabular-nums text-[#5C554E] font-medium shrink-0">
                    {it.durationDays} giorni
                  </span>
                </div>
                <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5 leading-snug">
                  {it.title}
                </div>
                <div className="text-[11px] text-[#5C554E] mt-0.5">
                  {it.stops.length} tappe principali
                </div>
              </button>
            );
          })}
        </nav>

        {/* Scheda completa dell'itinerario selezionato */}
        <article
          ref={detailPaneRef}
          className={`lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-5 ${
            mobileShowDetail ? 'block' : 'hidden lg:block print:block'
          }`}
        >
          <div className="no-print lg:hidden">
            <button
              type="button"
              onClick={() => setMobileShowDetail(false)}
              className="touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FAF8F4] border border-[#D8D0C3] text-[#8B1E2B] rounded-sm hover:bg-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Torna all’elenco itinerari ({itineraries.length})</span>
            </button>
          </div>
          <div className="border-b border-[#E2DBD0] pb-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                {activeItinerary.theme} · {activeItinerary.durationDays} giorni consigliati
              </span>
              <div className="no-print flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      view: 'map',
                      highlightItineraryId: activeItinerary.id,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] transition-colors cursor-pointer"
                >
                  <MapIcon className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                  <span>Sulla mappa</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleImport}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
                >
                  {importedId === activeItinerary.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Importato</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Importa in Il mio viaggio</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {activeItinerary.title}
            </h2>

            <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
              {activeItinerary.summary}
            </p>

            {importedId === activeItinerary.id && (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'my-trip' })}
                className="no-print text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Apri e modifica in Il mio viaggio →
              </button>
            )}
          </div>

          {/* Mappa interattiva con tappe e luoghi citati */}
          <PolandLocationsMap
            className="no-print"
            title={`Mappa interattiva: ${activeItinerary.title}`}
            subtitle={`${activeItinerary.stops.length} tappe in sequenza · ${citedPlacesCount} luoghi citati con accesso diretto alle schede`}
            markers={mapMarkers}
            polyline={routePolyline}
            focusMarkerIds={focusMarkerIds}
            autoFocusKey={activeItinerary.id}
            focusTrigger={focusTrigger}
            accentColor="crimson"
            heightClass="h-[16rem] sm:h-[19.5rem]"
            legendItems={[
              { color: '#8B1E2B', label: 'Tappa principale (ordine itinerario)' },
              { color: '#292524', label: 'Luogo citato nella tappa' },
              {
                color: '#B45309',
                border: '#F2D184',
                label: 'Tappa o luoghi evidenziati',
              },
            ]}
          />

          {/* Note logistiche, stagionalità e varianti */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3.5 text-xs sm:text-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C554E] flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                <span>Stagione ideale</span>
              </p>
              <p className="text-[#292524] leading-relaxed">
                {activeItinerary.bestSeason}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C554E] flex items-center gap-1.5 mb-1">
                <Train className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                <span>Collegamenti e trasporti</span>
              </p>
              <p className="text-[#292524] leading-relaxed">
                {activeItinerary.transportNotes}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C554E] flex items-center gap-1.5 mb-1">
                <Compass className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                <span>Varianti brevi</span>
              </p>
              <p className="text-[#292524] leading-relaxed">
                {activeItinerary.alternatives}
              </p>
            </div>
          </div>

          {/* Sequenza cronologica delle tappe */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-lg font-bold text-[#1C1917]">
                Tappe dell’itinerario in ordine geografico
              </h3>
              {focusedStopOrder !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setFocusedStopOrder(null);
                    setFocusTrigger((t) => t + 1);
                  }}
                  className="no-print text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  Mostra tutto il percorso →
                </button>
              )}
            </div>

            <ol className="space-y-3">
              {activeItinerary.stops.map((stop) => {
                const city = cityById[stop.cityId];
                const voiv = city ? voivodeshipById[city.voivodeshipId] : null;
                const stopPlaces = (stop.placeIds || [])
                  .map((pid) => placeById[pid])
                  .filter(Boolean);
                const isFocused = focusedStopOrder === stop.order;

                return (
                  <li
                    key={`${activeItinerary.id}-stop-${stop.order}`}
                    className={`border rounded-sm p-4 space-y-2 print-break-avoid transition-colors ${
                      isFocused
                        ? 'border-[#8B1E2B] bg-white'
                        : 'border-[#E2DBD0] bg-[#FAF8F4]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-bold text-[#8B1E2B] tabular-nums">
                          {String(stop.order).padStart(2, '0')}.
                        </span>
                        <h4 className="font-editorial text-base sm:text-lg font-bold text-[#1C1917]">
                          {stop.title}
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-[#5C554E] tabular-nums">
                        Tempo indicato: {stop.visitTime}
                      </span>
                    </div>

                    <p className="text-xs text-[#5C554E]">
                      {stop.geographicNote}
                      {voiv ? ` · ${activeCountry.regionUnitSingular}: ${voiv.nameIt}` : ''}
                    </p>

                    <p className="text-sm text-[#292524] leading-relaxed">
                      {stop.description}
                    </p>

                    <div className="no-print pt-2 border-t border-[#E2DBD0] flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => handleFocusStop(stop.order)}
                        className={`inline-flex items-center gap-1 font-semibold cursor-pointer ${
                          isFocused
                            ? 'text-[#8B1E2B] underline'
                            : 'text-[#1C1917] hover:text-[#8B1E2B]'
                        }`}
                      >
                        <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Centra tappa sulla mappa</span>
                      </button>
                      {city && (
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ view: 'city', cityId: city.id })
                            }
                            className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                          >
                            Scheda di {city.nameIt} →
                          </button>
                          <PolishNameInline
                            namePl={city.namePl}
                            nameIt={city.nameIt}
                            size="xs"
                          />
                        </span>
                      )}
                      {stopPlaces.map((pl) => (
                        <span
                          key={pl.id}
                          className="inline-flex flex-wrap items-center gap-1.5"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ view: 'place', placeId: pl.id })
                            }
                            className="inline-flex items-center gap-1.5 text-[#433E39] hover:text-[#8B1E2B] hover:underline cursor-pointer"
                          >
                            <span>{pl.nameIt}</span>
                            {pl.stars > 0 && <StarBadge stars={pl.stars} compact />}
                            {pl.unesco && <UnescoInsignia compact />}
                          </button>
                          <PolishNameInline
                            namePl={pl.namePl}
                            nameIt={pl.nameIt}
                            size="xs"
                          />
                        </span>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </article>
      </div>
    </div>
  );
}
