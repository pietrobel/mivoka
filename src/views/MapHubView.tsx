import React, { useEffect, useMemo, useState } from 'react';
import { Globe2, Map as MapIcon, Printer } from 'lucide-react';
import { CityTouristMap } from '../components/CityTouristMap';
import { PolandMap } from '../components/PolandMap';
import { PolishNameInline } from '../components/PolishNameBadge';
import { useGuide } from '../state/guideStore';
import { Place, TripDay, ViewRoute } from '../types/guide';

interface MapHubViewProps {
  onNavigate: (route: ViewRoute) => void;
  highlightVoivodeshipId?: string;
  highlightItineraryId?: string;
  personalTripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

export function MapHubView({
  onNavigate,
  highlightVoivodeshipId,
  highlightItineraryId,
  personalTripDays,
  onAddToTrip,
}: MapHubViewProps) {
  const {
    activeCountry,
    voivodeships,
    voivodeshipById,
    cities,
    cityById,
    getPlacesByCity,
  } = useGuide();

  const [mapMode, setMapMode] = useState<'poland' | 'city'>('poland');
  const [selectedCityId, setSelectedCityId] = useState<string>(
    activeCountry.startingCityDefault
  );

  useEffect(() => {
    setSelectedCityId(activeCountry.startingCityDefault);
  }, [activeCountry.id, activeCountry.startingCityDefault]);

  useEffect(() => {
    if (highlightVoivodeshipId || highlightItineraryId) {
      setMapMode('poland');
    }
  }, [highlightVoivodeshipId, highlightItineraryId]);

  const highlightedVoiv = highlightVoivodeshipId
    ? voivodeshipById[highlightVoivodeshipId]
    : null;

  const selectedCity =
    cityById[selectedCityId] ||
    cityById[activeCountry.startingCityDefault] ||
    cities[0];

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
  }, [selectedCity, getPlacesByCity]);

  const sortedAllCities = useMemo(
    () =>
      [...cities]
        .filter((c) => getPlacesByCity(c.id).length > 0)
        .sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it')),
    [cities, getPlacesByCity]
  );

  const regionsCountLabel = `${voivodeships.length} ${
    activeCountry.regionUnitPlural.charAt(0).toUpperCase() +
    activeCountry.regionUnitPlural.slice(1)
  }`;

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 border-b border-[#E2DBD0] pb-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Cartografia geografica · {activeCountry.nameIt}
          </p>
          <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {mapMode === 'city' && selectedCity ? (
              <>
                <span>Mappa turistica · {selectedCity.nameIt}</span>
                <PolishNameInline
                  namePl={selectedCity.namePl}
                  nameIt={selectedCity.nameIt}
                  size="sm"
                />
              </>
            ) : highlightedVoiv ? (
              <>
                <span>Mappa interattiva · {highlightedVoiv.nameIt}</span>
                <PolishNameInline
                  namePl={highlightedVoiv.namePl}
                  nameIt={highlightedVoiv.nameIt}
                  size="sm"
                />
              </>
            ) : (
              <span>
                Mappe interattive della {activeCountry.nameIt} e delle città
              </span>
            )}
          </h1>
        </div>

        <div className="no-print flex flex-wrap items-center gap-[0.5rem]">
          <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setMapMode('poland')}
              className={`touch-target lg:min-h-[2.25rem] inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mapMode === 'poland'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-[#FAF8F4]'
              }`}
            >
              <Globe2 className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
              <span>
                Atlante {activeCountry.nameIt} ({regionsCountLabel})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMapMode('city')}
              className={`touch-target lg:min-h-[2.25rem] inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer whitespace-nowrap ${
                mapMode === 'city'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-[#FAF8F4]'
              }`}
            >
              <MapIcon className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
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
              className="touch-target lg:min-h-[2.25rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold bg-[#1C1917] text-white rounded-sm hover:bg-[#3A3532] cursor-pointer"
            >
              Guida di {highlightedVoiv.nameIt} →
            </button>
          )}

          {mapMode === 'city' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.375rem] text-[0.75rem] font-medium bg-white border border-[#D8D0C3] rounded-sm text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
            >
              <Printer className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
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
        <div className="flex-1 min-h-0 flex flex-col gap-[0.625rem]">
          <div className="no-print shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-[0.75rem] py-[0.5rem] flex flex-wrap items-center justify-between gap-[0.5rem]">
            <div className="hidden sm:flex flex-wrap items-center gap-[0.25rem]">
              {activeCountry.featuredMapCityIds.map((cid) => {
                const c = cityById[cid];
                if (!c) return null;
                const active = selectedCity?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCityId(c.id)}
                    className={`px-[0.5rem] py-[0.25rem] text-[0.6875rem] font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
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

            <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-[0.5rem] shrink-0">
              <label htmlFor="city-map-select" className="text-[0.75rem] font-medium text-[#5C554E]">
                Città:
              </label>
              <select
                id="city-map-select"
                value={selectedCity?.id || ''}
                onChange={(e) => setSelectedCityId(e.target.value)}
                className="touch-target lg:min-h-[2rem] flex-1 sm:flex-initial text-[0.8125rem] bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm px-[0.625rem] py-[0.25rem] text-[#1C1917]"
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
                  className="touch-target lg:min-h-[2rem] px-[0.5rem] text-[0.75rem] font-semibold text-[#8B1E2B] hover:underline whitespace-nowrap cursor-pointer"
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
