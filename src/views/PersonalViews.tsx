import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  CalendarPlus,
  Heart,
  History,
  Map as MapIcon,
  Plus,
  Printer,
  Route,
  Trash2,
} from 'lucide-react';
import { useGuide } from '../state/guideStore';
import {
  FavoriteEntry,
  HistoryEntry,
  TripDay,
  ViewRoute,
} from '../types/guide';
import { PolandMap } from '../components/PolandMap';
import { StarBadge, UnescoInsignia } from '../components/EditorialBadges';
import { PolishNameInline } from '../components/PolishNameBadge';

interface MyTripViewProps {
  days: TripDay[];
  onNavigate: (route: ViewRoute) => void;
  onAddDay: () => void;
  onRemoveDay: (dayId: string) => void;
  onRenameDay: (dayId: string, title: string) => void;
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
  onRemoveFromTrip: (dayId: string, uid: string) => void;
  onMoveItem: (dayId: string, uid: string, direction: 'up' | 'down') => void;
  onMoveItemToDay: (fromDayId: string, uid: string, toDayId: string) => void;
  onUpdateNote: (dayId: string, uid: string, note: string) => void;
}

export function MyTripView({
  days,
  onNavigate,
  onAddDay,
  onRemoveDay,
  onRenameDay,
  onAddToTrip,
  onRemoveFromTrip,
  onMoveItem,
  onMoveItemToDay,
  onUpdateNote,
}: MyTripViewProps) {
  const { activeCountry, cities, cityById, places, placeById, voivodeshipById, itineraries } =
    useGuide();
  const sortedCities = useMemo(
    () => [...cities].sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it')),
    [cities]
  );
  const sortedPlaces = useMemo(
    () => [...places].sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it')),
    [places]
  );

  const [selectedDayId, setSelectedDayId] = useState<string>(days[0]?.id || '');
  const [selectedCityId, setSelectedCityId] = useState<string>(
    sortedCities[0]?.id || ''
  );
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    sortedPlaces[0]?.id || ''
  );
  const [showMapPreview, setShowMapPreview] = useState(false);

  useEffect(() => {
    setSelectedDayId(days[0]?.id || '');
    setSelectedCityId(sortedCities[0]?.id || '');
    setSelectedPlaceId(sortedPlaces[0]?.id || '');
  }, [activeCountry.id, days, sortedCities, sortedPlaces]);

  const effectiveDayId = days.some((d) => d.id === selectedDayId)
    ? selectedDayId
    : days[0]?.id;

  const totalStops = days.reduce((sum, d) => sum + d.items.length, 0);

  return (
    <div className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-6">
      {/* Intestazione stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Programma di Viaggio Personale · {activeCountry.nameIt}</span>
          <span>
            {days.length} {days.length === 1 ? 'giorno' : 'giorni'} ·{' '}
            {totalStops} {totalStops === 1 ? 'tappa' : 'tappe'}
          </span>
        </div>
      </div>

      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 print:border-0 print:px-0 print:pb-4 print:border-b">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Pianificazione personale salvata sul dispositivo · {days.length}{' '}
            {days.length === 1 ? 'giorno' : 'giorni'} · {totalStops}{' '}
            {totalStops === 1 ? 'tappa' : 'tappe'}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Il mio viaggio · {activeCountry.nameIt}
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Organizza le giornate, riordina le tappe, aggiungi annotazioni e stampa il programma in formato A4 anche offline.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowMapPreview((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
              showMapPreview
                ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                : 'bg-white border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EEE6]'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {showMapPreview ? 'Nascondi mappa' : 'Mappa tappe'}
            </span>
          </button>

          <button
            type="button"
            onClick={onAddDay}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] transition-colors cursor-pointer"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
            <span>Aggiungi giorno</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stampa PDF A4</span>
          </button>
        </div>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch print:block">
        {/* Pannello sinistro: aggiunta tappe + mappa personale */}
        <aside className="no-print lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1">
          <section className="bg-[#F2EEE6] border border-[#E2DBD0] rounded-sm p-3.5 space-y-3">
            <h2 className="font-editorial text-base font-bold text-[#1C1917]">
              Aggiungi città o luogo
            </h2>

            <div className="space-y-1">
              <label htmlFor="trip-target-day" className="block text-[11px] text-[#433E39] font-medium">
                Destinazione giornata:
              </label>
              <select
                id="trip-target-day"
                value={effectiveDayId}
                onChange={(e) => setSelectedDayId(e.target.value)}
                className="w-full text-xs bg-white border border-[#D8D0C3] rounded-sm px-2.5 py-1.5 text-[#1C1917]"
              >
                {days.map((d) => (
                  <option key={d.id} value={d.id}>
                    Giorno {d.dayNumber} — {d.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] text-[#433E39] font-medium">
                Aggiungi una città:
              </label>
              <div className="flex items-center gap-1.5">
                <select
                  aria-label="Seleziona città da aggiungere"
                  value={selectedCityId}
                  onChange={(e) => setSelectedCityId(e.target.value)}
                  className="w-full min-w-0 text-xs bg-white border border-[#D8D0C3] rounded-sm px-2.5 py-1.5 text-[#1C1917]"
                >
                  {sortedCities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameIt} ({c.namePl})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    selectedCityId &&
                    onAddToTrip('city', selectedCityId, effectiveDayId)
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Città</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] text-[#433E39] font-medium">
                Aggiungi un monumento o parco:
              </label>
              <div className="flex items-center gap-1.5">
                <select
                  aria-label="Seleziona monumento o parco da aggiungere"
                  value={selectedPlaceId}
                  onChange={(e) => setSelectedPlaceId(e.target.value)}
                  className="w-full min-w-0 text-xs bg-white border border-[#D8D0C3] rounded-sm px-2.5 py-1.5 text-[#1C1917]"
                >
                  {sortedPlaces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nameIt} — {cityById[p.cityId]?.nameIt || p.zone}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    selectedPlaceId &&
                    onAddToTrip('place', selectedPlaceId, effectiveDayId)
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-[#1F4D36] text-white rounded-sm hover:bg-[#163827] shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Luogo</span>
                </button>
              </div>
            </div>
          </section>

          {showMapPreview && (
            <section className="bg-white border border-[#E2DBD0] rounded-sm p-2.5">
              <PolandMap
                onNavigate={onNavigate}
                personalTripDays={days}
                showPersonalTrip={true}
                compact
                embedded
              />
            </section>
          )}

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 space-y-2 text-xs">
            <p className="font-semibold text-[#1C1917]">
              Riepilogo giornate
            </p>
            <ul className="space-y-1">
              {days.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between gap-2 text-[#433E39]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDayId(d.id)}
                    className={`text-left truncate cursor-pointer ${
                      d.id === effectiveDayId
                        ? 'font-semibold text-[#8B1E2B]'
                        : 'hover:text-[#1C1917]'
                    }`}
                  >
                    Giorno {d.dayNumber}: {d.title}
                  </button>
                  <span className="tabular-nums text-[11px] text-[#5C554E] shrink-0">
                    {d.items.length}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Pannello destro: giornate di viaggio */}
        <div className="lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto space-y-4">
          {days.map((day) => (
            <section
              key={day.id}
              className="bg-white border border-[#E2DBD0] rounded-sm overflow-hidden print-break-avoid"
            >
              <div className="bg-[#FAF8F4] border-b border-[#E2DBD0] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8B1E2B] shrink-0">
                    Giorno {day.dayNumber}
                  </span>
                  <input
                    type="text"
                    aria-label={`Titolo del giorno ${day.dayNumber}`}
                    value={day.title}
                    onChange={(e) => onRenameDay(day.id, e.target.value)}
                    className="font-editorial text-base sm:text-lg font-bold text-[#1C1917] bg-transparent border-b border-transparent focus:border-[#8B1E2B] focus:outline-none w-full"
                  />
                </div>

                <div className="no-print flex items-center gap-3 text-xs">
                  <span className="text-[#5C554E] tabular-nums">
                    {day.items.length}{' '}
                    {day.items.length === 1 ? 'tappa' : 'tappe'}
                  </span>
                  {days.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveDay(day.id)}
                      className="inline-flex items-center gap-1 text-[#5C554E] hover:text-[#8B1E2B] cursor-pointer"
                      title="Rimuovi giornata"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Elimina</span>
                    </button>
                  )}
                </div>
              </div>

              {day.items.length === 0 ? (
                <div className="p-4 text-xs sm:text-sm text-[#5C554E] flex flex-wrap items-center justify-between gap-3">
                  <span>
                    Nessuna tappa inserita. Aggiungi una città o un monumento dal pannello laterale oppure importa uno degli itinerari.
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'itineraries' })}
                    className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    <Route className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sfoglia gli itinerari ({itineraries.length}) →</span>
                  </button>
                </div>
              ) : (
                <ol className="divide-y divide-[#E2DBD0]">
                  {day.items.map((item, idx) => {
                    const isCity = item.type === 'city';
                    const city = isCity ? cityById[item.id] : null;
                    const place = !isCity ? placeById[item.id] : null;
                    const title = city?.nameIt || place?.nameIt || item.id;
                    const namePl = city?.namePl || place?.namePl || '';
                    const subtitle = city
                      ? `${
                          voivodeshipById[city.voivodeshipId]?.nameIt || ''
                        } · ${city.recommendedDuration}`
                      : place
                      ? `${
                          cityById[place.cityId]?.nameIt || place.zone
                        } · ${place.practical.recommendedTime}`
                      : '';

                    return (
                      <li key={item.uid} className="p-3.5 sm:p-4 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="font-mono text-xs font-bold text-[#8B1E2B] tabular-nums">
                                {idx + 1}.
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5C554E]">
                                {isCity ? 'Località' : 'Luogo'}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  isCity
                                    ? onNavigate({ view: 'city', cityId: item.id })
                                    : onNavigate({ view: 'place', placeId: item.id })
                                }
                                className="font-editorial text-base sm:text-lg font-bold text-[#1C1917] hover:text-[#8B1E2B] hover:underline text-left cursor-pointer"
                              >
                                {title}
                              </button>
                              {namePl && (
                                <PolishNameInline
                                  namePl={namePl}
                                  nameIt={title}
                                  size="xs"
                                />
                              )}
                              {place && place.stars > 0 && (
                                <StarBadge stars={place.stars} compact />
                              )}
                              {place?.unesco && <UnescoInsignia compact />}
                            </div>
                            <p className="text-xs text-[#5C554E] mt-0.5">
                              {subtitle}
                            </p>
                          </div>

                          <div className="no-print flex flex-wrap items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => onMoveItem(day.id, item.uid, 'up')}
                              className="p-1.5 border border-[#D8D0C3] rounded-sm text-[#433E39] hover:bg-[#F2EEE6] disabled:opacity-35 cursor-pointer"
                              aria-label="Sposta su"
                              title="Sposta su"
                            >
                              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === day.items.length - 1}
                              onClick={() => onMoveItem(day.id, item.uid, 'down')}
                              className="p-1.5 border border-[#D8D0C3] rounded-sm text-[#433E39] hover:bg-[#F2EEE6] disabled:opacity-35 cursor-pointer"
                              aria-label="Sposta giù"
                              title="Sposta giù"
                            >
                              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>

                            {days.length > 1 && (
                              <select
                                aria-label="Sposta in un altro giorno"
                                value={day.id}
                                onChange={(e) =>
                                  onMoveItemToDay(day.id, item.uid, e.target.value)
                                }
                                className="text-xs bg-white border border-[#D8D0C3] rounded-sm px-2 py-1 text-[#292524]"
                              >
                                {days.map((target) => (
                                  <option key={target.id} value={target.id}>
                                    Giorno {target.dayNumber}
                                  </option>
                                ))}
                              </select>
                            )}

                            <button
                              type="button"
                              onClick={() => onRemoveFromTrip(day.id, item.uid)}
                              className="p-1.5 border border-[#D8D0C3] rounded-sm text-[#5C554E] hover:text-[#8B1E2B] hover:border-[#8B1E2B] cursor-pointer"
                              aria-label="Rimuovi tappa"
                              title="Rimuovi tappa"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor={`note-${item.uid}`}
                            className="sr-only"
                          >
                            Annotazioni personali per {title}
                          </label>
                          <input
                            id={`note-${item.uid}`}
                            type="text"
                            value={item.note || ''}
                            onChange={(e) =>
                              onUpdateNote(day.id, item.uid, e.target.value)
                            }
                            placeholder="Aggiungi note personali (orario treno, prenotazione ingresso, indirizzo)..."
                            className="w-full text-xs text-[#292524] bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm px-3 py-1.5 focus:outline-none focus:border-[#8B1E2B]"
                          />
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FavoritesViewProps {
  favorites: FavoriteEntry[];
  history: HistoryEntry[];
  days: TripDay[];
  onNavigate: (route: ViewRoute) => void;
  onToggleFavorite: (type: 'city' | 'place' | 'voivodeship', id: string) => void;
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
  onClearHistory: () => void;
}

export function FavoritesView({
  favorites,
  history,
  days,
  onNavigate,
  onToggleFavorite,
  onAddToTrip,
  onClearHistory,
}: FavoritesViewProps) {
  const { activeCountry, cityById, placeById, voivodeshipById } = useGuide();
  const voivFavs = favorites.filter((f) => f.type === 'voivodeship');
  const cityFavs = favorites.filter((f) => f.type === 'city');
  const placeFavs = favorites.filter((f) => f.type === 'place');

  const resolveHistoryLabel = (entry: HistoryEntry) => {
    if (entry.type === 'voivodeship') {
      const v = voivodeshipById[entry.id];
      return v
        ? {
            title: v.nameIt,
            namePl: v.namePl,
            sub: activeCountry.regionUnitSingular,
          }
        : null;
    }
    if (entry.type === 'city') {
      const c = cityById[entry.id];
      return c
        ? {
            title: c.nameIt,
            namePl: c.namePl,
            sub: `${voivodeshipById[c.voivodeshipId]?.nameIt || ''}`,
          }
        : null;
    }
    const p = placeById[entry.id];
    return p
      ? {
          title: p.nameIt,
          namePl: p.namePl,
          sub: `${cityById[p.cityId]?.nameIt || p.zone}`,
        }
      : null;
  };

  const quickCityButtons = activeCountry.featuredCityIds
    .slice(0, 2)
    .map((cid) => cityById[cid])
    .filter(Boolean);

  return (
    <div className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-6">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3 print:border-0 print:px-0 print:pb-4 print:border-b">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Archivio personale offline · {activeCountry.nameIt} · {favorites.length} preferiti
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Preferiti e Cronologia di Consultazione
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Regioni, città e schede salvate insieme alle ultime pagine consultate.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Stampa preferiti PDF</span>
        </button>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch print:block">
        {/* Colonna sinistra: Preferiti */}
        <div className="lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto space-y-5 pr-1">
          {favorites.length === 0 ? (
            <section className="bg-white border border-[#E2DBD0] rounded-sm p-6 text-center space-y-3">
              <Bookmark className="w-6 h-6 text-[#8B1E2B] mx-auto" aria-hidden="true" />
              <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                Nessuna voce salvata tra i preferiti
              </h2>
              <p className="text-xs sm:text-sm text-[#5C554E] max-w-md mx-auto">
                Apri la scheda di una città, di un {activeCountry.regionUnitSingular} o di un monumento e premi Preferiti per ritrovarla rapidamente anche senza connessione.
              </p>
              <div className="no-print pt-1 flex flex-wrap justify-center gap-2.5">
                {quickCityButtons.map((qc, idx) => (
                  <button
                    key={qc.id}
                    type="button"
                    onClick={() => onNavigate({ view: 'city', cityId: qc.id })}
                    className={
                      idx === 0
                        ? 'px-3.5 py-2 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] cursor-pointer'
                        : 'px-3.5 py-2 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] cursor-pointer'
                    }
                  >
                    Esplora {qc.nameIt}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <div className="space-y-5">
              {cityFavs.length > 0 && (
                <section className="space-y-2.5">
                  <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                    Città e località salvate ({cityFavs.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {cityFavs.map((f) => {
                      const c = cityById[f.id];
                      if (!c) return null;
                      return (
                        <div
                          key={`fav-city-${c.id}`}
                          className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex flex-col justify-between gap-2.5"
                        >
                          <div>
                            <p className="text-[11px] text-[#5C554E]">
                              {voivodeshipById[c.voivodeshipId]?.nameIt}
                            </p>
                            <div className="flex flex-wrap items-baseline gap-1.5 mt-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({ view: 'city', cityId: c.id })
                                }
                                className="font-editorial text-base font-bold text-[#1C1917] hover:text-[#8B1E2B] hover:underline text-left cursor-pointer"
                              >
                                {c.nameIt}
                              </button>
                              <PolishNameInline
                                namePl={c.namePl}
                                nameIt={c.nameIt}
                                size="xs"
                              />
                            </div>
                            <p className="text-xs text-[#433E39] mt-1 line-clamp-2">
                              {c.overview}
                            </p>
                          </div>
                          <div className="no-print pt-2 border-t border-[#E2DBD0] flex items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                onAddToTrip('city', c.id, days[0]?.id)
                              }
                              className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                            >
                              + Aggiungi al viaggio
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleFavorite('city', c.id)}
                              className="text-[#5C554E] hover:text-[#8B1E2B] cursor-pointer"
                            >
                              Rimuovi
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {placeFavs.length > 0 && (
                <section className="space-y-2.5">
                  <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                    Monumenti, parchi e santuari salvati ({placeFavs.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {placeFavs.map((f) => {
                      const p = placeById[f.id];
                      if (!p) return null;
                      return (
                        <div
                          key={`fav-place-${p.id}`}
                          className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex flex-col justify-between gap-2.5"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-[11px] text-[#5C554E]">
                                {cityById[p.cityId]?.nameIt || p.zone}
                              </span>
                              <StarBadge stars={p.stars} compact />
                            </div>
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({ view: 'place', placeId: p.id })
                                }
                                className="font-editorial text-base font-bold text-[#1C1917] hover:text-[#8B1E2B] hover:underline text-left cursor-pointer"
                              >
                                {p.nameIt}
                              </button>
                              <PolishNameInline
                                namePl={p.namePl}
                                nameIt={p.nameIt}
                                size="xs"
                              />
                            </div>
                          </div>
                          <div className="no-print pt-2 border-t border-[#E2DBD0] flex items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                onAddToTrip('place', p.id, days[0]?.id)
                              }
                              className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                            >
                              + Aggiungi al viaggio
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleFavorite('place', p.id)}
                              className="text-[#5C554E] hover:text-[#8B1E2B] cursor-pointer"
                            >
                              Rimuovi
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {voivFavs.length > 0 && (
                <section className="space-y-2.5">
                  <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                    {activeCountry.regionNavLabel} salvati ({voivFavs.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {voivFavs.map((f) => {
                      const v = voivodeshipById[f.id];
                      if (!v) return null;
                      return (
                        <div
                          key={`fav-voiv-${v.id}`}
                          className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    view: 'voivodeship',
                                    voivodeshipId: v.id,
                                  })
                                }
                                className="font-editorial text-base font-bold text-[#1C1917] hover:text-[#8B1E2B] hover:underline text-left cursor-pointer"
                              >
                                {v.nameIt}
                              </button>
                              <PolishNameInline
                                namePl={v.namePl}
                                nameIt={v.nameIt}
                                size="xs"
                              />
                            </div>
                            <p className="text-xs text-[#5C554E]">
                              Capoluogo: {v.capital}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleFavorite('voivodeship', v.id)}
                            className="no-print text-xs text-[#5C554E] hover:text-[#8B1E2B] cursor-pointer"
                          >
                            Rimuovi
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Colonna destra: Cronologia recente */}
        <section className="no-print lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll bg-white border border-[#E2DBD0] rounded-sm p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-[#E2DBD0] pb-2.5">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#8B1E2B]" aria-hidden="true" />
              <h2 className="font-editorial text-base font-bold text-[#1C1917]">
                Ultime schede consultate
              </h2>
            </div>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-[11px] text-[#5C554E] hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Cancella
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="text-xs text-[#5C554E]">
              Nessuna scheda consultata di recente in questa sessione.
            </p>
          ) : (
            <div className="divide-y divide-[#E2DBD0]">
              {history.slice(0, 15).map((entry) => {
                const info = resolveHistoryLabel(entry);
                if (!info) return null;
                return (
                  <div
                    key={`${entry.type}-${entry.id}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (entry.type === 'voivodeship') {
                        onNavigate({
                          view: 'voivodeship',
                          voivodeshipId: entry.id,
                        });
                      } else if (entry.type === 'city') {
                        onNavigate({ view: 'city', cityId: entry.id });
                      } else {
                        onNavigate({ view: 'place', placeId: entry.id });
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (entry.type === 'voivodeship') {
                          onNavigate({
                            view: 'voivodeship',
                            voivodeshipId: entry.id,
                          });
                        } else if (entry.type === 'city') {
                          onNavigate({ view: 'city', cityId: entry.id });
                        } else {
                          onNavigate({ view: 'place', placeId: entry.id });
                        }
                      }
                    }}
                    className="w-full text-left py-2.5 hover:bg-[#FAF8F4] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-xs sm:text-sm text-[#1C1917] flex flex-wrap items-baseline gap-1.5">
                        <span className="truncate">{info.title}</span>
                        <PolishNameInline
                          namePl={info.namePl}
                          nameIt={info.title}
                          size="xs"
                        />
                      </div>
                      <div className="text-[11px] text-[#5C554E] truncate">
                        {info.sub}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#8B1E2B] shrink-0">
                      →
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
