import React, { useEffect, useMemo, useState } from 'react';
import { Award, BookOpen, Search, Trees } from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { CategoryType, StarRating, ViewRoute } from '../types/guide';
import { matchesSearchQuery } from '../utils/searchMatch';
import {
  CATEGORY_LABELS,
  CategoryMetadata,
  PLACE_TYPE_LABELS,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from '../components/EditorialBadges';
import { PolishNameInline } from '../components/PolishNameBadge';

interface ExploreViewProps {
  onNavigate: (route: ViewRoute) => void;
}

export function ExploreView({ onNavigate }: ExploreViewProps) {
  const {
    activeCountry,
    voivodeships,
    voivodeshipById,
    cities,
    cityById,
    places,
    unescoSites,
  } = useGuide();

  const [query, setQuery] = useState('');
  const [selectedVoiv, setSelectedVoiv] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryType[]>([]);
  const [selectedStar, setSelectedStar] = useState<StarRating | null>(null);
  const [onlyUnesco, setOnlyUnesco] = useState(false);

  const [exploreTab, setExploreTab] = useState<'results' | 'az'>('results');

  useEffect(() => {
    setSelectedVoiv('');
    setQuery('');
  }, [activeCountry.id]);

  const toggleCategory = (cat: CategoryType) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedVoiv('');
    setSelectedCategories([]);
    setSelectedStar(null);
    setOnlyUnesco(false);
  };

  const filteredPlaces = useMemo(() => {
    const trimmedQuery = query.trim();
    return places
      .filter((p) => {
        if (selectedVoiv && p.voivodeshipId !== selectedVoiv) return false;
        if (
          selectedCategories.length > 0 &&
          !selectedCategories.every((cat) => p.categories.includes(cat))
        ) {
          return false;
        }
        if (selectedStar !== null && p.stars !== selectedStar) return false;
        if (onlyUnesco && !p.unesco) return false;
        if (trimmedQuery) {
          const city = cityById[p.cityId];
          const voiv = voivodeshipById[p.voivodeshipId];
          const matched = matchesSearchQuery(trimmedQuery, [
            p.nameIt,
            p.namePl,
            p.zone,
            city?.nameIt,
            city?.namePl,
            voiv?.nameIt,
            voiv?.namePl,
            p.description.presentation,
            p.unesco?.officialName,
          ]);
          if (!matched) return false;
        }
        return true;
      })
      .sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it'));
  }, [
    places,
    cityById,
    voivodeshipById,
    query,
    selectedVoiv,
    selectedCategories,
    selectedStar,
    onlyUnesco,
  ]);

  const filteredCities = useMemo(() => {
    const trimmedQuery = query.trim();
    return cities
      .filter((c) => {
        if (selectedVoiv && c.voivodeshipId !== selectedVoiv) return false;
        if (trimmedQuery) {
          const voiv = voivodeshipById[c.voivodeshipId];
          const matched = matchesSearchQuery(trimmedQuery, [
            c.nameIt,
            c.namePl,
            voiv?.nameIt,
            voiv?.namePl,
            c.overview,
          ]);
          if (!matched) return false;
        }
        return true;
      })
      .sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it'));
  }, [cities, voivodeshipById, query, selectedVoiv]);

  const alphaPlaces = useMemo(() => {
    const groups: Record<string, typeof places> = {};
    const sorted = [...places].sort((a, b) =>
      a.nameIt.localeCompare(b.nameIt, 'it')
    );
    for (const p of sorted) {
      const letter = p.nameIt.charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(p);
    }
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b, 'it'));
  }, [places]);

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      {/* Intestazione compatta */}
      <header className="shrink-0 border-b border-[#E2DBD0] pb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Ricerca, filtri combinabili e indice geografico
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
            Esplora la {activeCountry.nameIt}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'unesco' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] hover:border-[#1E3A5F] text-[#1E3A5F] rounded-sm transition-colors cursor-pointer"
          >
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>UNESCO ({unescoSites.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'nature' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] hover:border-[#1F4D36] text-[#1F4D36] rounded-sm transition-colors cursor-pointer"
          >
            <Trees className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Natura e Parchi</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'culture' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] hover:border-[#8B1E2B] text-[#8B1E2B] rounded-sm transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Storia e Cultura</span>
          </button>
        </div>
      </header>

      {/* Barra ricerca + filtri combinabili */}
      <section className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm p-3.5 space-y-2.5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-6 relative">
            <Search
              className="w-4 h-4 text-[#787067] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (exploreTab !== 'results') setExploreTab('results');
              }}
              placeholder={`Cerca località, monumenti, castelli, parchi (italiano o ${activeCountry.speechLabel})...`}
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#1C1917] focus:outline-none focus:border-[#8B1E2B]"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="explore-voiv-select" className="sr-only">
              Filtra per {activeCountry.regionUnitSingular}
            </label>
            <select
              id="explore-voiv-select"
              value={selectedVoiv}
              onChange={(e) => {
                setSelectedVoiv(e.target.value);
                if (exploreTab !== 'results') setExploreTab('results');
              }}
              className="w-full py-1.5 px-2.5 text-xs sm:text-sm bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#1C1917] focus:outline-none focus:border-[#8B1E2B]"
            >
              <option value="">
                Tutti i {voivodeships.length} {activeCountry.regionUnitPlural}
              </option>
              {voivodeships.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.nameIt} ({v.namePl})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex justify-end">
            <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4] w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setExploreTab('results')}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  exploreTab === 'results'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                Schede ({filteredPlaces.length})
              </button>
              <button
                type="button"
                onClick={() => setExploreTab('az')}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-semibold border-l border-[#D8D0C3] cursor-pointer ${
                  exploreTab === 'az'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                Indice A–Z
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-[#5C554E] mr-0.5">Categorie:</span>
          {(['storico', 'artistico', 'religioso', 'ambientale'] as CategoryType[]).map(
            (cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    toggleCategory(cat);
                    setExploreTab('results');
                  }}
                  className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                      : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            }
          )}

          <span className="text-[#D6CEC2] mx-1" aria-hidden="true">|</span>

          {[
            { val: 2 as StarRating, label: '★★ Da non perdere' },
            { val: 1 as StarRating, label: '★ Consigliato' },
            { val: 0 as StarRating, label: 'Senza stelle' },
          ].map((item) => (
            <button
              key={item.val}
              type="button"
              onClick={() => {
                setSelectedStar((prev) =>
                  prev === item.val ? null : item.val
                );
                setExploreTab('results');
              }}
              className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                selectedStar === item.val
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setOnlyUnesco((v) => !v);
              setExploreTab('results');
            }}
            className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
              onlyUnesco
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
            }`}
          >
            Solo UNESCO
          </button>

          {(query ||
            selectedVoiv ||
            selectedCategories.length > 0 ||
            selectedStar !== null ||
            onlyUnesco) && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
            >
              Azzera filtri
            </button>
          )}
        </div>
      </section>

      {/* Area risultati con scorrimento interno controllato */}
      <div className="flex-1 min-h-0 lg:overflow-y-auto mivoka-scroll pr-1">
        {exploreTab === 'results' ? (
          <div className="space-y-5 pb-2">
            {selectedCategories.length === 0 &&
              selectedStar === null &&
              !onlyUnesco &&
              filteredCities.length > 0 && (
                <div>
                  <h2 className="font-editorial text-lg font-bold text-[#1C1917] mb-2">
                    Città e località ({filteredCities.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {filteredCities.map((city) => (
                      <div
                        key={city.id}
                        role="button"
                        tabIndex={0}
                        onClick={() =>
                          onNavigate({ view: 'city', cityId: city.id })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onNavigate({ view: 'city', cityId: city.id });
                          }
                        }}
                        className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-3 transition-colors cursor-pointer"
                      >
                        <div className="text-[11px] text-[#5C554E] truncate">
                          {voivodeshipById[city.voivodeshipId]?.nameIt}
                        </div>
                        <div className="font-editorial text-base font-bold text-[#1C1917] mt-0.5 flex flex-wrap items-baseline gap-1.5">
                          <span>{city.nameIt}</span>
                          <PolishNameInline
                            namePl={city.namePl}
                            nameIt={city.nameIt}
                            size="xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            <div>
              <h2 className="font-editorial text-lg font-bold text-[#1C1917] mb-2">
                Schede di monumenti, chiese, castelli e parchi ({filteredPlaces.length})
              </h2>
              {filteredPlaces.length === 0 ? (
                <div className="bg-white border border-[#E2DBD0] rounded-sm p-6 text-sm text-[#5C554E]">
                  Nessun luogo soddisfa tutti i filtri combinati selezionati.
                </div>
              ) : (
                <div className="divide-y divide-[#E2DBD0] bg-white border border-[#E2DBD0] rounded-sm">
                  {filteredPlaces.map((place) => (
                    <div
                      key={place.id}
                      role="button"
                      tabIndex={0}
                      onClick={() =>
                        onNavigate({ view: 'place', placeId: place.id })
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate({ view: 'place', placeId: place.id });
                        }
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-[#FAF8F4] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-editorial text-base font-bold text-[#1C1917]">
                            {place.nameIt}
                          </span>
                          {place.stars > 0 && (
                            <span className="text-xs font-bold text-[#8B1E2B]" aria-hidden="true">
                              {place.stars === 2 ? '★★' : '★'}
                            </span>
                          )}
                          <PolishNameInline
                            namePl={place.namePl}
                            nameIt={place.nameIt}
                            size="xs"
                          />
                          {place.unesco && <UnescoInsignia compact />}
                          {place.verificationNote && (
                            <VerificationNotice note={place.verificationNote} compact />
                          )}
                        </div>
                        <div className="text-xs text-[#5C554E] flex flex-wrap items-center gap-1.5">
                          {cityById[place.cityId] && (
                            <>
                              <span className="font-medium text-[#292524]">
                                {cityById[place.cityId]?.nameIt}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>
                            {voivodeshipById[place.voivodeshipId]?.nameIt}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{PLACE_TYPE_LABELS[place.type]}</span>
                          <span aria-hidden="true">·</span>
                          <CategoryMetadata categories={place.categories} />
                        </div>
                        <p className="text-xs text-[#433E39] leading-relaxed line-clamp-2 pt-0.5">
                          {place.description.presentation}
                        </p>
                      </div>
                      <div className="shrink-0">
                        <StarBadge stars={place.stars} compact />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-2">
            {alphaPlaces.map(([letter, items]) => (
              <div
                key={letter}
                className="bg-white border border-[#E2DBD0] rounded-sm p-3.5"
              >
                <h3 className="font-editorial text-base font-bold text-[#8B1E2B] border-b border-[#E2DBD0] pb-1 mb-2">
                  {letter}
                </h3>
                <ul className="space-y-1 text-xs">
                  {items.map((p) => (
                    <li key={p.id} className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onNavigate({ view: 'place', placeId: p.id })}
                        className="text-left text-[#292524] hover:text-[#8B1E2B] hover:underline cursor-pointer"
                      >
                        {p.nameIt}
                      </button>
                      <PolishNameInline
                        namePl={p.namePl}
                        nameIt={p.nameIt}
                        size="xs"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
