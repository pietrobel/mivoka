import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { CategoryType, StarRating, ViewRoute } from '../types/guide';
import { matchesSearchQuery } from '../utils/searchMatch';
import {
  CATEGORY_LABELS,
  CategoryMetadata,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from './EditorialBadges';
import { PolishNameInline } from './PolishNameBadge';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: ViewRoute) => void;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const {
    activeCountry,
    voivodeships,
    voivodeshipById,
    cities,
    cityById,
    places,
  } = useGuide();
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryType[]>([]);
  const [selectedStar, setSelectedStar] = useState<StarRating | null>(null);
  const [onlyUnesco, setOnlyUnesco] = useState(false);

  const toggleCategory = (cat: CategoryType) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const results = useMemo(() => {
    const trimmedQuery = query.trim();
    const hasFilter =
      selectedCategories.length > 0 || selectedStar !== null || onlyUnesco;

    const matchedVoiv = hasFilter
      ? []
      : voivodeships.filter((v) => {
          if (!trimmedQuery) return false;
          return matchesSearchQuery(trimmedQuery, [
            v.nameIt,
            v.namePl,
            v.capital,
          ]);
        });

    const matchedCities = hasFilter
      ? []
      : cities.filter((c) => {
          if (!trimmedQuery) return false;
          const voiv = voivodeshipById[c.voivodeshipId];
          return matchesSearchQuery(trimmedQuery, [
            c.nameIt,
            c.namePl,
            voiv?.nameIt,
            voiv?.namePl,
            c.overview,
          ]);
        });

    const matchedPlaces = places.filter((p) => {
      if (trimmedQuery) {
        const city = cityById[p.cityId];
        const voiv = voivodeshipById[p.voivodeshipId];
        const textMatch = matchesSearchQuery(trimmedQuery, [
          p.nameIt,
          p.namePl,
          p.zone,
          city?.nameIt,
          city?.namePl,
          voiv?.nameIt,
          voiv?.namePl,
          p.unesco?.officialName,
        ]);
        if (!textMatch) return false;
      } else if (!hasFilter) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.every((cat) => p.categories.includes(cat))
      ) {
        return false;
      }
      if (selectedStar !== null && p.stars !== selectedStar) {
        return false;
      }
      if (onlyUnesco && !p.unesco) {
        return false;
      }
      return true;
    });

    return { matchedVoiv, matchedCities, matchedPlaces };
  }, [
    query,
    selectedCategories,
    selectedStar,
    onlyUnesco,
    voivodeships,
    voivodeshipById,
    cities,
    cityById,
    places,
  ]);

  if (!open) return null;

  const go = (route: ViewRoute) => {
    onNavigate(route);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center p-4 sm:pt-14 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Ricerca globale nella guida"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-[#E2DBD0] px-4 py-3 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#8B1E2B] shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cerca città, monumenti, castelli, parchi o siti UNESCO (in italiano o ${activeCountry.speechLabel})...`}
            className="w-full bg-transparent text-sm sm:text-base text-[#1C1917] placeholder:text-[#787067] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="touch-target flex items-center justify-center text-[#5C554E] hover:text-[#1C1917]"
            aria-label="Chiudi ricerca"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filtri combinabili */}
        <div className="bg-[#F2EEE6] border-b border-[#E2DBD0] px-4 py-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[#433E39] mr-1">Filtri:</span>
          {(['storico', 'artistico', 'religioso', 'ambientale'] as CategoryType[]).map(
            (cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`px-2.5 py-1 rounded-sm border transition-colors ${
                    active
                      ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                      : 'bg-white text-[#292524] border-[#D8D0C3] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            }
          )}
          <span className="text-[#B7AEA0]" aria-hidden="true">|</span>
          {[
            { val: 2 as StarRating, label: '★★ Da non perdere' },
            { val: 1 as StarRating, label: '★ Consigliato' },
            { val: 0 as StarRating, label: 'Senza stelle' },
          ].map((s) => (
            <button
              key={s.val}
              type="button"
              onClick={() =>
                setSelectedStar((prev) => (prev === s.val ? null : s.val))
              }
              className={`px-2.5 py-1 rounded-sm border transition-colors ${
                selectedStar === s.val
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-white text-[#292524] border-[#D8D0C3] hover:bg-[#FAF8F4]'
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyUnesco((v) => !v)}
            className={`px-2.5 py-1 rounded-sm border transition-colors ${
              onlyUnesco
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-white text-[#292524] border-[#D8D0C3] hover:bg-[#FAF8F4]'
            }`}
          >
            Solo UNESCO
          </button>
        </div>

        {/* Risultati */}
        <div className="max-h-[60dvh] overflow-y-auto p-4 space-y-5">
          {!query.trim() &&
          selectedCategories.length === 0 &&
          selectedStar === null &&
          !onlyUnesco ? (
            <div className="text-sm text-[#5C554E] py-4 text-center">
              Digita un nome italiano o in lingua {activeCountry.speechLabel} (es.{' '}
              {activeCountry.id === 'germania' ? (
                <>
                  <em>Berlino</em>, <em>München</em>, <em>Neuschwanstein</em>, <em>Colonia</em>
                </>
              ) : (
                <>
                  <em>Cracovia</em>, <em>Wrocław</em>, <em>Białowieża</em>, <em>Wawel</em>,{' '}
                  <em>Malbork</em>
                </>
              )}
              ) oppure attiva uno dei filtri sopra.
            </div>
          ) : results.matchedVoiv.length === 0 &&
            results.matchedCities.length === 0 &&
            results.matchedPlaces.length === 0 ? (
            <div className="text-sm text-[#5C554E] py-6 text-center">
              Nessun risultato trovato per i criteri selezionati.
            </div>
          ) : (
            <>
              {results.matchedVoiv.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                    {activeCountry.regionUnitPlural.charAt(0).toUpperCase() +
                      activeCountry.regionUnitPlural.slice(1)}{' '}
                    ({results.matchedVoiv.length})
                  </p>
                  <div className="divide-y divide-[#E2DBD0] bg-white border border-[#E2DBD0] rounded-sm">
                    {results.matchedVoiv.map((v) => (
                      <div
                        key={v.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => go({ view: 'voivodeship', voivodeshipId: v.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            go({ view: 'voivodeship', voivodeshipId: v.id });
                          }
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#F7F4EE] flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                          <span className="font-semibold text-sm text-[#1C1917]">
                            {v.nameIt}
                          </span>
                          <PolishNameInline
                            namePl={v.namePl}
                            nameIt={v.nameIt}
                            size="xs"
                          />
                          <span className="text-xs text-[#5C554E]">
                            · Capoluogo: {v.capital}
                          </span>
                        </div>
                        <span className="text-xs text-[#8B1E2B] font-medium shrink-0">
                          Regione →
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.matchedCities.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                    Città e località ({results.matchedCities.length})
                  </p>
                  <div className="divide-y divide-[#E2DBD0] bg-white border border-[#E2DBD0] rounded-sm">
                    {results.matchedCities.map((c) => (
                      <div
                        key={c.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => go({ view: 'city', cityId: c.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            go({ view: 'city', cityId: c.id });
                          }
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#F7F4EE] flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                          <span className="font-semibold text-sm text-[#1C1917]">
                            {c.nameIt}
                          </span>
                          <PolishNameInline
                            namePl={c.namePl}
                            nameIt={c.nameIt}
                            size="xs"
                          />
                          <span className="text-xs text-[#5C554E]">
                            · {voivodeshipById[c.voivodeshipId]?.nameIt}
                          </span>
                        </div>
                        <span className="text-xs text-[#8B1E2B] font-medium shrink-0">
                          Città →
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.matchedPlaces.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                    Monumenti, parchi e luoghi ({results.matchedPlaces.length})
                  </p>
                  <div className="divide-y divide-[#E2DBD0] bg-white border border-[#E2DBD0] rounded-sm">
                    {results.matchedPlaces.map((p) => (
                      <div
                        key={p.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => go({ view: 'place', placeId: p.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            go({ view: 'place', placeId: p.id });
                          }
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-[#F7F4EE] flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-semibold text-sm text-[#1C1917]">
                              {p.nameIt}
                            </span>
                            {p.stars > 0 && (
                              <span className="text-xs font-bold text-[#8B1E2B]" aria-hidden="true">
                                {p.stars === 2 ? '★★' : '★'}
                              </span>
                            )}
                            <PolishNameInline
                              namePl={p.namePl}
                              nameIt={p.nameIt}
                              size="xs"
                            />
                            {p.unesco && <UnescoInsignia compact />}
                            {p.verificationNote && (
                              <VerificationNotice note={p.verificationNote} compact />
                            )}
                          </div>
                          <div className="text-xs text-[#5C554E] mt-0.5 flex flex-wrap items-center gap-2">
                            {cityById[p.cityId] && (
                              <>
                                <span className="font-medium text-[#292524]">
                                  {cityById[p.cityId]?.nameIt}
                                </span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <span>{voivodeshipById[p.voivodeshipId]?.nameIt}</span>
                            <span aria-hidden="true">·</span>
                            <CategoryMetadata categories={p.categories} />
                          </div>
                        </div>
                        <div className="shrink-0">
                          <StarBadge stars={p.stars} compact />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
