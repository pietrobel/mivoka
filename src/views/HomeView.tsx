import React, { useState } from 'react';
import { Award, BookOpen, Compass, Globe2, Map as MapIcon, Route, Trees } from 'lucide-react';
import { PlaceVisual } from '../components/EditorialBadges';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { PolandMap } from '../components/PolandMap';
import { PolishNameInline } from '../components/PolishNameBadge';
import { resolveEntityMedia } from '../data/photos';
import { useGuide } from '../state/guideStore';
import { TripDay, ViewRoute } from '../types/guide';

interface HomeViewProps {
  onNavigate: (route: ViewRoute) => void;
  personalTripDays: TripDay[];
}

export function HomeView({ onNavigate, personalTripDays }: HomeViewProps) {
  const {
    activeCountry,
    countries,
    installedGuides,
    busyCountryId,
    openCountry,
    voivodeships,
    voivodeshipById,
    cities,
    cityById,
    places,
    unescoSites,
    itineraries,
    getPlacesByCity,
  } = useGuide();

  const [homeTab, setHomeTab] = useState<'cities' | 'voivodeships' | 'themes'>('cities');

  const otherCountries = countries.filter((c) => c.id !== activeCountry.id);

  const featuredCities = activeCountry.featuredCityIds
    .map((id) => cityById[id])
    .filter(Boolean);

  const regionsLabel = `${voivodeships.length} ${
    activeCountry.regionUnitPlural.charAt(0).toUpperCase() +
    activeCountry.regionUnitPlural.slice(1)
  }`;
  const regionSingularTitle =
    activeCountry.regionUnitSingular.charAt(0).toUpperCase() +
    activeCountry.regionUnitSingular.slice(1);

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      {/* Fascia editoriale compatta + KPI inline */}
      <section className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src="/assets/aistudio/copilot_image_1796059878962_772415ac.png"
            alt="Logo Mivoka — Guida turistica online"
            className="h-14 sm:h-16 w-auto shrink-0 object-contain bg-transparent select-none"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
              <span>
                {activeCountry.subtitle} · {activeCountry.nameIt} ({activeCountry.nativeName})
              </span>
              <span className="text-[#D8D0C3]" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'library' })}
                className="inline-flex items-center gap-1 text-[#1E3A5F] hover:underline normal-case tracking-normal text-[11px] font-semibold cursor-pointer"
              >
                <Globe2 className="w-3 h-3" aria-hidden="true" />
                <span>Libreria Guide ({countries.length})</span>
              </button>
              {otherCountries.map((other) => {
                const isInstalled = Boolean(installedGuides[other.id]);
                return (
                  <button
                    key={other.id}
                    type="button"
                    disabled={Boolean(busyCountryId)}
                    onClick={async () => {
                      const ok = await openCountry(other.id);
                      if (!ok) onNavigate({ view: 'library' });
                    }}
                    className="inline-flex items-center gap-1 text-[#8B1E2B] hover:underline normal-case tracking-normal text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {isInstalled
                        ? `Passa a ${other.nameIt} →`
                        : `Apri guida ${other.nameIt} →`}
                    </span>
                  </button>
                );
              })}
            </div>
            <h1 className="font-editorial text-[1.25rem] sm:text-[1.5rem] xl:text-[1.625rem] font-bold tracking-tight text-[#1C1917] leading-tight mt-0.5">
              Mivoka, guida interattiva della {activeCountry.nameIt} in lingua italiana
            </h1>
            <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
              {activeCountry.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 xl:gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-4 px-3 py-1.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm text-xs">
            <div>
              <span className="font-editorial font-bold text-base tabular-nums text-[#1C1917]">
                {voivodeships.length}
              </span>
              <span className="text-[11px] text-[#5C554E] ml-1">
                {activeCountry.regionUnitPlural}
              </span>
            </div>
            <span className="text-[#D8D0C3]" aria-hidden="true">|</span>
            <div>
              <span className="font-editorial font-bold text-base tabular-nums text-[#1C1917]">
                {places.length}
              </span>
              <span className="text-[11px] text-[#5C554E] ml-1">schede</span>
            </div>
            <span className="text-[#D8D0C3]" aria-hidden="true">|</span>
            <div>
              <span className="font-editorial font-bold text-base tabular-nums text-[#1C1917]">
                {unescoSites.length}
              </span>
              <span className="text-[11px] text-[#5C554E] ml-1">UNESCO</span>
            </div>
            <span className="text-[#D8D0C3]" aria-hidden="true">|</span>
            <div>
              <span className="font-editorial font-bold text-base tabular-nums text-[#1C1917]">
                {itineraries.length}
              </span>
              <span className="text-[11px] text-[#5C554E] ml-1">itinerari</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'map' })}
              className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mappe città &amp; Atlante</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'explore' })}
              className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Indice e filtri</span>
            </button>
            <PWAInstallButton variant="action" hideWhenInstalled />
          </div>
        </div>
      </section>

      {/* Area centrale a due pannelli affiancati */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        <section className="lg:col-span-7 flex flex-col gap-2.5 min-h-0">
          <div className="shrink-0 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex border border-[#D8D0C3] rounded-sm overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setHomeTab('cities')}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  homeTab === 'cities'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-[#FAF8F4]'
                }`}
              >
                Destinazioni iniziali ({featuredCities.length})
              </button>
              <button
                type="button"
                onClick={() => setHomeTab('voivodeships')}
                className={`px-3 py-1.5 text-xs font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                  homeTab === 'voivodeships'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-[#FAF8F4]'
                }`}
              >
                {regionsLabel}
              </button>
              <button
                type="button"
                onClick={() => setHomeTab('themes')}
                className={`px-3 py-1.5 text-xs font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                  homeTab === 'themes'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-[#FAF8F4]'
                }`}
              >
                Temi e Itinerari
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'cities' })}
                className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Tutte le città ({cities.length}) →
              </button>
            </div>
          </div>

          {homeTab === 'cities' && (
            <div className="flex-1 min-h-0 flex flex-col gap-2.5">
              <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featuredCities.map((city) => {
                  const media = resolveEntityMedia('city', city.id, city);
                  const regionLabel = voivodeshipById[city.voivodeshipId]?.nameIt || '';
                  const cityPlaces = getPlacesByCity(city.id);
                  const mergedIds = new Set([
                    ...city.zones.flatMap((z) => z.placeIds),
                    ...cityPlaces.map((p) => p.id),
                  ]);
                  const mergedZonesCount = new Set([
                    ...city.zones.map((z) => z.title),
                    ...cityPlaces.map((p) => p.zone),
                  ]).size;

                  return (
                    <article
                      key={city.id}
                      className="bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-3 flex gap-3 min-h-0 transition-colors"
                    >
                      <div className="w-24 sm:w-28 xl:w-32 shrink-0 flex flex-col">
                        <PlaceVisual
                          photo={media.mainPhoto}
                          titleIt={city.nameIt}
                          titlePl={city.namePl}
                          aspectClass="aspect-[4/3] sm:h-full"
                          showCaption={false}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                        <div>
                          <div className="text-[10px] text-[#5C554E] truncate">
                            {regionLabel}
                          </div>
                          <h2 className="font-editorial text-lg xl:text-xl font-bold text-[#1C1917] leading-tight mt-0.5 flex flex-wrap items-baseline gap-1.5">
                            <span>{city.nameIt}</span>
                            <PolishNameInline
                              namePl={city.namePl}
                              nameIt={city.nameIt}
                              size="xs"
                            />
                          </h2>
                          <p className="text-xs text-[#292524] mt-1 leading-snug line-clamp-3">
                            {city.overview}
                          </p>
                        </div>

                        <div className="pt-1.5 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#5C554E] tabular-nums truncate">
                            {mergedZonesCount} zone · {mergedIds.size} schede
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate({ view: 'city', cityId: city.id })}
                            className="px-2.5 py-1 text-[11px] font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors shrink-0 cursor-pointer"
                          >
                            Apri {city.nameIt}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="shrink-0 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'unesco' })}
                  className="text-left bg-white border border-[#E2DBD0] hover:border-[#1E3A5F] rounded-sm p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F]">
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>UNESCO ({unescoSites.length})</span>
                  </div>
                  <p className="text-[11px] text-[#5C554E] mt-0.5 line-clamp-1">
                    Beni culturali e naturali
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'nature' })}
                  className="text-left bg-white border border-[#E2DBD0] hover:border-[#1F4D36] rounded-sm p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F4D36]">
                    <Trees className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Natura e Parchi</span>
                  </div>
                  <p className="text-[11px] text-[#5C554E] mt-0.5 line-clamp-1">
                    Parchi nazionali, laghi e montagne
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'culture' })}
                  className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#8B1E2B]">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Storia e Cultura</span>
                  </div>
                  <p className="text-[11px] text-[#5C554E] mt-0.5 line-clamp-1">
                    Arte, storia e architetture
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'itineraries' })}
                  className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#8B1E2B]">
                    <Route className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Itinerari ({itineraries.length})</span>
                  </div>
                  <p className="text-[11px] text-[#5C554E] mt-0.5 line-clamp-1">
                    Percorsi e pianificazione
                  </p>
                </button>
              </div>
            </div>
          )}

          {homeTab === 'voivodeships' && (
            <div className="flex-1 min-h-0 flex flex-col gap-2">
              <div className="flex-1 min-h-0 grid grid-cols-2 sm:grid-cols-4 gap-2 overflow-y-auto mivoka-scroll">
                {voivodeships.map((v, idx) => (
                  <div
                    key={v.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      onNavigate({ view: 'voivodeship', voivodeshipId: v.id })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onNavigate({ view: 'voivodeship', voivodeshipId: v.id });
                      }
                    }}
                    className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm px-3 py-2 flex flex-col justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-[10px] text-[#5C554E] tabular-nums truncate">
                        {String(idx + 1).padStart(2, '0')} · {regionSingularTitle}
                      </div>
                      <div className="font-editorial font-bold text-sm text-[#1C1917] mt-0.5 leading-snug flex flex-wrap items-baseline gap-1">
                        <span>{v.nameIt}</span>
                        <PolishNameInline
                          namePl={v.namePl}
                          nameIt={v.nameIt}
                          size="xs"
                        />
                      </div>
                    </div>
                    <div className="text-[11px] text-[#5C554E] mt-1 truncate">
                      Capoluogo: {v.capital}
                    </div>
                  </div>
                ))}
              </div>
              <div className="shrink-0 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'voivodeships' })}
                  className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  Apri indice comparativo completo dei {voivodeships.length}{' '}
                  {activeCountry.regionUnitPlural} →
                </button>
              </div>
            </div>
          )}

          {homeTab === 'themes' && (
            <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto mivoka-scroll">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'unesco' })}
                className="text-left bg-white border border-[#E2DBD0] rounded-sm p-4 hover:border-[#1E3A5F] transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <Award className="w-5 h-5 text-[#1E3A5F]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-2">
                    Patrimonio UNESCO ({unescoSites.length})
                  </h3>
                  <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                    Tutti i {unescoSites.length} siti iscritti nella guida della{' '}
                    {activeCountry.nameIt}, incluse le proprietà transnazionali e i criteri di
                    riconoscimento.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1E3A5F]">
                  Esplora i siti UNESCO →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'nature' })}
                className="text-left bg-white border border-[#E2DBD0] rounded-sm p-4 hover:border-[#1F4D36] transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <Trees className="w-5 h-5 text-[#1F4D36]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-2">
                    Turismo Naturalistico
                  </h3>
                  <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                    Parchi nazionali, riserve, aree montane, laghi e litorali della{' '}
                    {activeCountry.nameIt}.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1F4D36]">
                  Scopri le aree naturali →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'culture' })}
                className="text-left bg-white border border-[#E2DBD0] rounded-sm p-4 hover:border-[#8B1E2B] transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <BookOpen className="w-5 h-5 text-[#8B1E2B]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-2">
                    Storia e Cultura
                  </h3>
                  <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                    Saggi storici, correnti artistiche, musica, tradizioni civili e leggende
                    a confronto.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#8B1E2B]">
                  Leggi gli approfondimenti →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'itineraries' })}
                className="text-left bg-white border border-[#E2DBD0] rounded-sm p-4 hover:border-[#8B1E2B] transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <Route className="w-5 h-5 text-[#8B1E2B]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-2">
                    Itinerari e Mio Viaggio
                  </h3>
                  <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                    {itineraries.length} percorsi tematici importabili nel pianificatore
                    personale giorno per giorno, pronti per la stampa A4.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#8B1E2B]">
                  Vedi tutti gli itinerari →
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Pannello destro: Mappa interattiva */}
        <aside className="lg:col-span-5 min-h-0 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              Mappa cliccabile dei {voivodeships.length} {activeCountry.regionUnitPlural}
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'map' })}
              className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
            >
              Apri atlante e piante città →
            </button>
          </div>
          <div className="flex-1 min-h-0 flex flex-col">
            <PolandMap
              onNavigate={onNavigate}
              personalTripDays={personalTripDays}
              compact
              embedded
              fitViewport
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
