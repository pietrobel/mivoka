import React, { useMemo, useState } from 'react';
import { Globe2, Map as MapIcon, Printer } from 'lucide-react';
import { PolandMap } from '../components/PolandMap';
import { CityTouristMap } from '../components/CityTouristMap';
import { CITIES, CITY_BY_ID } from '../data/cities';
import { getPlacesByCity } from '../data/places';
import { VOIVODESHIP_BY_ID } from '../data/voivodships';
import { Place, TripDay, ViewRoute } from '../types/guide';

interface MapHubViewProps {
  onNavigate: (route: ViewRoute) => void;
  highlightVoivodeshipId?: string;
  highlightItineraryId?: string;
  personalTripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

const FEATURED_MAP_CITY_IDS = [
  'varsavia',
  'cracovia',
  'breslavia',
  'danzica',
  'poznan',
  'torun',
  'lublino',
  'lodz',
  'katowice',
  'stettino',
  'zamosc',
  'zakopane',
];

export function MapHubView({
  onNavigate,
  highlightVoivodeshipId,
  highlightItineraryId,
  personalTripDays,
  onAddToTrip,
}: MapHubViewProps) {
  const [mapMode, setMapMode] = useState<'poland' | 'city'>(
    highlightVoivodeshipId || highlightItineraryId ? 'poland' : 'poland'
  );
  const [selectedCityId, setSelectedCityId] = useState<string>('cracovia');

  const highlightedVoiv = highlightVoivodeshipId
    ? VOIVODESHIP_BY_ID[highlightVoivodeshipId]
    : null;

  const selectedCity = CITY_BY_ID[selectedCityId] || CITY_BY_ID['cracovia'];

  const orderedCityPlaces = useMemo(() => {
    if (!selectedCity) return [] as Place[];
    const seen = new Set<string>();
    const list: Place[] = [];
    const cityPlaces = getPlacesByCity(selectedCity.id);
    const byId = new Map(cityPlaces.map((p) => [p.id, p]));

    for (const z of selectedCity.zones) {
      for (const pid of z.placeIds) {
        const p = byId.get(pid);
        if (p && !seen.has(p.id)) {
          seen.add(p.id);
          list.push(p);
        }
      }
    }
    for (const p of cityPlaces) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        list.push(p);
      }
    }
    return list;
  }, [selectedCity]);

  const sortedAllCities = useMemo(
    () =>
      [...CITIES]
        .filter((c) => getPlacesByCity(c.id).length > 0)
        .sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it')),
    []
  );

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 border-b border-[#E2DBD0] pb-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Cartografia geografica della Polonia
          </p>
          <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] truncate">
            {mapMode === 'city' && selectedCity
              ? `Mappa turistica · ${selectedCity.nameIt} (${selectedCity.namePl})`
              : highlightedVoiv
              ? `Mappa interattiva · ${highlightedVoiv.nameIt}`
              : 'Mappe interattive della Polonia e delle città'}
          </h1>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setMapMode('poland')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mapMode === 'poland'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-[#FAF8F4]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Atlante Polonia (16 Voivodati)</span>
            </button>
            <button
              type="button"
              onClick={() => setMapMode('city')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer whitespace-nowrap ${
                mapMode === 'city'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-[#FAF8F4]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mappe turistiche delle città</span>
            </button>
          </div>

          {mapMode === 'poland' && highlightedVoiv && (
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  view: 'voivodeship',
                  voivodeshipId: highlightedVoiv.id,
                })
              }
              className="px-3 py-1.5 text-xs font-semibold bg-[#1C1917] text-white rounded-sm hover:bg-[#3A3532] cursor-pointer"
            >
              Guida di {highlightedVoiv.nameIt} →
            </button>
          )}

          {mapMode === 'city' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] rounded-sm text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Stampa A4</span>
            </button>
          )}
        </div>
      </header>

      {mapMode === 'poland' ? (
        <div className="flex-1 min-h-0 flex flex-col">
          <PolandMap
            onNavigate={onNavigate}
            highlightVoivodeshipId={highlightVoivodeshipId}
            highlightItineraryId={highlightItineraryId}
            personalTripDays={personalTripDays}
            fitViewport
          />
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col gap-2.5">
          {/* Selettore rapido città compatto */}
          <div className="no-print shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {FEATURED_MAP_CITY_IDS.map((cid) => {
                const c = CITY_BY_ID[cid];
                if (!c) return null;
                const active = selectedCity?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCityId(c.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                        : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    {c.nameIt}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="city-map-select" className="text-[11px] font-medium text-[#5C554E] hidden sm:inline">
                Località:
              </label>
              <select
                id="city-map-select"
                value={selectedCity?.id || ''}
                onChange={(e) => setSelectedCityId(e.target.value)}
                className="text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm px-2 py-1 text-[#1C1917]"
              >
                {sortedAllCities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameIt} ({c.namePl})
                  </option>
                ))}
              </select>
              {selectedCity && (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'city', cityId: selectedCity.id })}
                  className="text-xs font-semibold text-[#8B1E2B] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Guida →
                </button>
              )}
            </div>
          </div>

          {selectedCity && (
            <div className="flex-1 min-h-0 flex flex-col">
              <CityTouristMap
                city={selectedCity}
                places={orderedCityPlaces}
                fitViewport
                onOpenPlace={(placeId) => onNavigate({ view: 'place', placeId })}
                onAddPlaceToTrip={(placeId) =>
                  onAddToTrip('place', placeId, personalTripDays[0]?.id)
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
