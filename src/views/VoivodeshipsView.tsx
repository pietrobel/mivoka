import React, { useEffect, useState } from 'react';
import { Heart, MapPin, Printer } from 'lucide-react';
import { City, Place, ViewRoute } from '../types/guide';
import {
  CategoryMetadata,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from '../components/EditorialBadges';
import { PhotoGallery } from '../components/PhotoGallery';
import { resolveEntityMedia } from '../data/photos';
import { useGuide } from '../state/guideStore';
import {
  PolishNameInline,
  PolishSpeakerButton,
} from '../components/PolishNameBadge';

function normalizeLookup(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function resolveHistoricTownRoute(
  nameIt: string,
  namePl: string | undefined,
  regionCities: City[],
  regionPlaces: Place[],
  allCities: City[]
): { route: ViewRoute; label: string } | null {
  const candidates = [nameIt, namePl].filter(Boolean).map((v) => normalizeLookup(v!));
  const cityPool = [...regionCities, ...allCities];

  for (const cand of candidates) {
    const firstWord = cand.split(/[\s/()]+/)[0];
    const placeMatch =
      regionPlaces.find((p) => {
        const pn = normalizeLookup(p.nameIt);
        return (
          pn.startsWith(`${cand}:`) ||
          pn.startsWith(`${cand} (`) ||
          (firstWord.length > 3 && pn.startsWith(`${firstWord}:`))
        );
      }) || regionPlaces.find((p) => normalizeLookup(p.nameIt).includes(cand));
    if (placeMatch) {
      return {
        route: { view: 'place', placeId: placeMatch.id },
        label: 'Apri scheda →',
      };
    }

    const cityMatch = cityPool.find((c) => {
      const ci = normalizeLookup(c.nameIt);
      const cp = normalizeLookup(c.namePl);
      return ci === cand || cp === cand || ci.includes(cand) || cp.includes(cand);
    });
    if (cityMatch) {
      return {
        route: { view: 'city', cityId: cityMatch.id },
        label: 'Apri località →',
      };
    }
  }
  return null;
}

export function VoivodeshipsIndexView({
  onNavigate,
}: {
  onNavigate: (route: ViewRoute) => void;
}) {
  const { activeCountry, voivodeships, getPlacesByVoivodeship } = useGuide();
  const unitSingularCap =
    activeCountry.regionUnitSingular.charAt(0).toUpperCase() +
    activeCountry.regionUnitSingular.slice(1);
  const unitPluralCap =
    activeCountry.regionUnitPlural.charAt(0).toUpperCase() +
    activeCountry.regionUnitPlural.slice(1);

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Suddivisione amministrativa e geografica · {activeCountry.nameIt}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            I {voivodeships.length} {unitPluralCap} della {activeCountry.nameIt}
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Ogni {activeCountry.regionUnitSingular} ({activeCountry.regionUnitNative}) dispone di una monografia con geografia, storia, città, luoghi, UNESCO, parchi e itinerari.
          </p>
        </div>
        <span className="text-xs font-semibold text-[#5C554E] shrink-0 tabular-nums">
          {voivodeships.length} regioni amministrative
        </span>
      </header>

      <div className="flex-1 min-h-0 lg:overflow-y-auto mivoka-scroll pr-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 content-start">
          {voivodeships.map((v, idx) => {
            const regionPlaces = getPlacesByVoivodeship(v.id);
            const localityCount = new Set([
              ...v.mainCities,
              ...regionPlaces.map((p) => p.cityId),
            ]).size;
            return (
              <article
                key={v.id}
                className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex flex-col justify-between gap-2.5 hover:border-[#8B1E2B] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#5C554E]">
                    <span className="tabular-nums font-medium truncate">
                      {String(idx + 1).padStart(2, '0')} · {unitSingularCap}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {v.areaKm2.toLocaleString('it-IT')} km²
                    </span>
                  </div>
                  <h2 className="font-editorial text-lg font-bold text-[#1C1917] mt-0.5 leading-snug flex flex-wrap items-baseline gap-1.5">
                    <span>{v.nameIt}</span>
                    <PolishNameInline
                      namePl={v.namePl}
                      nameIt={v.nameIt}
                      size="xs"
                    />
                  </h2>
                  <p className="text-[11px] text-[#8B1E2B] font-medium flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span>Capoluogo: {v.capital}</span>
                    <PolishSpeakerButton text={v.capital} size="xs" />
                  </p>
                  <p className="text-xs text-[#292524] mt-1.5 leading-relaxed line-clamp-3">
                    {v.summary}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E2DBD0] flex items-center justify-between gap-2">
                  <div className="text-[11px] text-[#5C554E] truncate">
                    {localityCount} loc. · {regionPlaces.length} schede · {v.unescoIds.length} UNESCO
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'voivodeship', voivodeshipId: v.id })
                    }
                    className="px-2.5 py-1.5 text-[11px] font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer shrink-0"
                  >
                    Apri
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface VoivodeshipDetailViewProps {
  voivodeshipId: string;
  onNavigate: (route: ViewRoute) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

type VoivTab = 'overview' | 'cities' | 'places' | 'heritage';

export function VoivodeshipDetailView({
  voivodeshipId,
  onNavigate,
  isFavorite,
  onToggleFavorite,
}: VoivodeshipDetailViewProps) {
  const {
    activeCountry,
    voivodeships,
    voivodeshipById,
    cities: allCities,
    cityById,
    unescoSites: allUnescoSites,
    itineraries,
    mapData,
    getPlacesByVoivodeship,
  } = useGuide();

  const [activeTab, setActiveTab] = useState<VoivTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [voivodeshipId]);

  const unitSingularCap =
    activeCountry.regionUnitSingular.charAt(0).toUpperCase() +
    activeCountry.regionUnitSingular.slice(1);

  const voiv = voivodeshipById[voivodeshipId];
  if (!voiv) {
    return (
      <div className="py-12 text-center">
        <p className="text-base text-[#5C554E]">
          {unitSingularCap} non trovato nella guida della {activeCountry.nameIt}.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'voivodeships' })}
          className="mt-4 text-sm font-semibold text-[#8B1E2B] hover:underline"
        >
          Torna all’elenco ({voivodeships.length} {activeCountry.regionUnitPlural})
        </button>
      </div>
    );
  }

  const voivIndex = voivodeships.findIndex((v) => v.id === voiv.id);
  const prevVoiv =
    voivIndex > 0 ? voivodeships[voivIndex - 1] : voivodeships[voivodeships.length - 1];
  const nextVoiv =
    voivIndex >= 0 && voivIndex < voivodeships.length - 1
      ? voivodeships[voivIndex + 1]
      : voivodeships[0];

  const places = getPlacesByVoivodeship(voiv.id);
  const allCityIdsInVoiv = Array.from(
    new Set([...voiv.mainCities, ...places.map((p) => p.cityId)])
  );
  const cities = allCityIdsInVoiv
    .map((id) => cityById[id])
    .filter(Boolean);
  const placesByCityId = cities.map((c) => ({
    city: c,
    items: places.filter((p) => p.cityId === c.id),
  }));
  const unescoSites = allUnescoSites.filter((u) =>
    u.voivodeshipIds.includes(voiv.id)
  );
  const recItineraries = voiv.recommendedItineraryIds
    .map((id) => itineraries.find((it) => it.id === id))
    .filter(Boolean);
  const media = resolveEntityMedia('voivodeship', voiv.id, voiv);

  return (
    <article className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-8">
      {/* Intestazione dedicata alla stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Guida Turistica della {activeCountry.nameIt}</span>
          <span>
            {unitSingularCap}: {voiv.nameIt} ({voiv.namePl})
          </span>
        </div>
      </div>

      {/* Intestazione compatta + tab bar */}
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-2.5 space-y-2 print:border-0 print:px-0 print:pb-4 print:border-b">
        <div className="no-print flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-[#5C554E]">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'voivodeships' })}
              className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
            >
              Tutti i {activeCountry.regionUnitPlural}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'map', highlightVoivodeshipId: voiv.id })
              }
              className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
            >
              Sulla mappa
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'voivodeship', voivodeshipId: prevVoiv.id })
              }
              className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
            >
              ← {prevVoiv.nameIt}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'voivodeship', voivodeshipId: nextVoiv.id })
              }
              className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
            >
              {nextVoiv.nameIt} →
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-sm font-medium transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                  : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Nei preferiti' : 'Salva'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] leading-tight">
                {voiv.nameIt}
              </h1>
              <PolishNameInline
                namePl={voiv.namePl}
                nameIt={voiv.nameIt}
                size="md"
                textClassName="text-xs sm:text-sm font-semibold text-[#8B1E2B]"
              />
              <span className="text-xs text-[#5C554E] tabular-nums inline-flex items-center gap-1">
                <span>
                  · Capoluogo: <strong className="text-[#1C1917]">{voiv.capital}</strong>
                </span>
                <PolishSpeakerButton text={voiv.capital} size="xs" />
                <span>· {voiv.areaKm2.toLocaleString('it-IT')} km²</span>
              </span>
            </div>
          </div>

          <div className="no-print inline-flex flex-wrap border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4] shrink-0">
            {[
              { id: 'overview', label: 'Profilo & Foto' },
              { id: 'cities', label: `Città & Borghi (${cities.length})` },
              { id: 'places', label: `Luoghi (${places.length})` },
              { id: 'heritage', label: 'Patrimonio & Itinerari' },
            ].map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as VoivTab)}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  idx > 0 ? 'border-l border-[#D8D0C3]' : ''
                } ${
                  activeTab === tab.id
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Area contenuti 16:9 a pannelli (in stampa mostra tutte le sezioni in sequenza) */}
      <div className="flex-1 min-h-0 print:block print:space-y-8">
        {/* Tab 1: Profilo geografico, storico e galleria */}
        <section
          className={`${
            activeTab === 'overview'
              ? 'lg:h-full grid grid-cols-1 lg:grid-cols-12 gap-4'
              : 'hidden print:grid print:grid-cols-12 print:gap-6'
          } print:h-auto`}
        >
          <div className="lg:col-span-6 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:col-span-7 bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5 space-y-4">
            <p className="text-sm sm:text-base text-[#292524] leading-relaxed font-medium border-b border-[#E2DBD0] pb-3">
              {voiv.summary}
            </p>

            <div className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                Profilo geografico e storico
              </h2>
              {voiv.geographyAndHistory.map((p, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-[15px] text-[#292524] leading-relaxed ${
                    idx === 0 ? 'drop-cap' : ''
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h3 className="font-editorial text-base font-bold text-[#1C1917] mb-2">
                Caratteristiche del territorio
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#292524] leading-relaxed list-disc pl-5">
                {voiv.territoryFeatures.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[#EEF3EF] border border-[#D3DFD6] rounded-sm p-4 print-break-avoid">
              <h3 className="font-editorial text-base font-bold text-[#1F4D36] mb-1.5">
                Paesaggi, montagne, laghi e foreste
              </h3>
              <p className="text-xs sm:text-sm text-[#1F3A2B] leading-relaxed">
                {voiv.landscapes}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:col-span-5 space-y-3">
            <PhotoGallery
              mainPhoto={media.mainPhoto}
              galleryPhotos={media.galleryPhotos}
              instagramUrl={media.instagramUrl}
              titleIt={voiv.nameIt}
              titlePl={voiv.namePl}
              subtitle={`Voivodato · Capoluogo ${voiv.capital}`}
              aspectClass="responsive-frame"
            />

            {/* Mini-mappa di localizzazione geografica */}
            {mapData && (
              <div className="bg-white border border-[#E2DBD0] rounded-sm p-3 print-break-avoid grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-6">
                  <svg
                    viewBox={mapData.viewBox}
                    className="w-full h-auto max-h-[165px]"
                    role="img"
                    aria-label={`Posizione di ${voiv.nameIt} in ${activeCountry.nameIt}`}
                  >
                    {voivodeships.map((region) => {
                      const geom = mapData.regionPaths[region.id];
                      if (!geom) return null;
                      const isCurrent = region.id === voiv.id;
                      return (
                        <path
                          key={region.id}
                          d={geom.path}
                          fill={isCurrent ? '#8B1E2B' : '#EFECE4'}
                          stroke={isCurrent ? '#6D1520' : '#C5BDB0'}
                          strokeWidth={isCurrent ? 1.8 : 0.9}
                          className="cursor-pointer"
                          onClick={() =>
                            onNavigate({ view: 'voivodeship', voivodeshipId: region.id })
                          }
                        >
                          <title>{region.nameIt}</title>
                        </path>
                      );
                    })}
                  </svg>
                </div>
                <div className="sm:col-span-6 space-y-1.5 text-xs text-[#433E39]">
                  <p className="font-semibold uppercase tracking-wider text-[10px] text-[#5C554E]">
                    Collocazione geografica
                  </p>
                  <p className="leading-relaxed">
                    Clicca su un {activeCountry.regionUnitSingular} confinante nella cartina per spostarti direttamente nella sua monografia regionale.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'map', highlightVoivodeshipId: voiv.id })
                    }
                    className="no-print text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    Apri nell’Atlante interattivo →
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Tab 2: Città principali e borghi */}
        <section
          className={`${
            activeTab === 'cities'
              ? 'lg:h-full lg:overflow-y-auto mivoka-scroll pr-1 space-y-6'
              : 'hidden print:block print:pt-6 print:border-t print:border-[#E2DBD0] print:space-y-6'
          }`}
        >
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] mb-3">
              Città principali e località approfondite
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {cities.map((city) => (
                <article
                  key={city.id}
                  className="bg-white border border-[#E2DBD0] rounded-sm p-4 flex flex-col justify-between gap-2.5 print-break-avoid"
                >
                  <div>
                    <div className="text-xs text-[#5C554E]">
                      {city.recommendedDuration}
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-0.5 flex flex-wrap items-baseline gap-1.5">
                      <span>{city.nameIt}</span>
                      <PolishNameInline
                        namePl={city.namePl}
                        nameIt={city.nameIt}
                        size="xs"
                      />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292524] mt-1.5 leading-relaxed line-clamp-4">
                      {city.overview}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'city', cityId: city.id })}
                    className="no-print text-left text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    Apri la guida completa di {city.nameIt} →
                  </button>
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E2DBD0] pt-5 print-break-avoid">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] mb-3">
              Centri storici e borghi di interesse
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {voiv.historicTowns.map((town) => {
                const target = resolveHistoricTownRoute(
                  town.nameIt,
                  town.namePl,
                  cities,
                  places,
                  allCities
                );
                return (
                  <div
                    key={town.nameIt}
                    className={`bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex flex-col justify-between gap-2 ${
                      target ? 'hover:border-[#8B1E2B] transition-colors' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#8B1E2B] shrink-0" aria-hidden="true" />
                        {target ? (
                          <button
                            type="button"
                            onClick={() => onNavigate(target.route)}
                            className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] hover:text-[#8B1E2B] text-left cursor-pointer"
                          >
                            {town.nameIt}
                          </button>
                        ) : (
                          <h3 className="font-editorial font-bold text-sm sm:text-base text-[#1C1917]">
                            {town.nameIt}
                          </h3>
                        )}
                        <PolishNameInline
                          namePl={town.namePl || town.nameIt}
                          nameIt={town.nameIt}
                          size="xs"
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                        {town.note}
                      </p>
                    </div>
                    {target && (
                      <button
                        type="button"
                        onClick={() => onNavigate(target.route)}
                        className="no-print text-left text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                      >
                        {target.label}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tab 3: Schede luogo della regione raggruppate per città */}
        <section
          className={`${
            activeTab === 'places'
              ? 'lg:h-full lg:overflow-y-auto mivoka-scroll pr-1 space-y-5'
              : 'hidden print:block print:pt-6 print:border-t print:border-[#E2DBD0] print:space-y-5'
          }`}
        >
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917]">
            Luoghi ed edifici per città e area geografica ({places.length})
          </h2>

          {placesByCityId
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <div key={group.city.id} className="print-city-section space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2DBD0] pb-1">
                  <h3 className="font-editorial text-lg font-bold text-[#8B1E2B] flex flex-wrap items-baseline gap-1.5">
                    <span>{group.city.nameIt}</span>
                    <PolishNameInline
                      namePl={group.city.namePl}
                      nameIt={group.city.nameIt}
                      size="xs"
                    />
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'city', cityId: group.city.id })
                    }
                    className="no-print text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    Apri guida di {group.city.nameIt} →
                  </button>
                </div>

                <div className="divide-y divide-[#E2DBD0] bg-white border border-[#E2DBD0] rounded-sm">
                  {group.items.map((p) => (
                    <div
                      key={p.id}
                      className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 print-break-avoid"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ view: 'place', placeId: p.id })
                            }
                            className="font-editorial text-base font-bold text-[#1C1917] hover:text-[#8B1E2B] text-left cursor-pointer"
                          >
                            {p.nameIt}
                          </button>
                          <PolishNameInline
                            namePl={p.namePl}
                            nameIt={p.nameIt}
                            size="xs"
                          />
                          {p.stars > 0 && (
                            <span className="text-xs font-bold text-[#8B1E2B]" aria-hidden="true">
                              {p.stars === 2 ? '★★' : '★'}
                            </span>
                          )}
                          {p.unesco && <UnescoInsignia compact />}
                          {p.verificationNote && (
                            <VerificationNotice note={p.verificationNote} compact />
                          )}
                        </div>
                        <div className="text-xs text-[#5C554E] mt-0.5 flex flex-wrap items-center gap-2">
                          <span>{p.zone}</span>
                          <span aria-hidden="true">·</span>
                          <CategoryMetadata categories={p.categories} />
                        </div>
                        <p className="text-xs text-[#433E39] mt-1 leading-relaxed line-clamp-2">
                          {p.description.presentation}
                        </p>
                        {p.verificationNote && (
                          <p className="text-xs text-[#7C4A03] mt-1">
                            Nota: {p.verificationNote}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <StarBadge stars={p.stars} compact />
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'place', placeId: p.id })
                          }
                          className="no-print text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                        >
                          Scheda →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          {voiv.crossRefs && voiv.crossRefs.length > 0 && (
            <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-2 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#5C554E]">
                Rimandi geografici in altri {activeCountry.regionUnitPlural}
              </p>
              <ul className="space-y-1.5">
                {voiv.crossRefs.map((ref, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() =>
                        ref.targetPlaceId
                          ? onNavigate({ view: 'place', placeId: ref.targetPlaceId })
                          : onNavigate({
                              view: 'voivodeship',
                              voivodeshipId: ref.targetVoivodeshipId,
                            })
                      }
                      className="text-[#8B1E2B] font-medium hover:underline cursor-pointer text-left"
                    >
                      {ref.label} →
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Tab 4: Patrimonio dettagliato, UNESCO, gastronomia e itinerari */}
        <section
          className={`${
            activeTab === 'heritage'
              ? 'lg:h-full lg:overflow-y-auto mivoka-scroll pr-1 space-y-5'
              : 'hidden print:block print:pt-6 print:border-t print:border-[#E2DBD0] print:space-y-6'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h3 className="font-editorial text-base font-bold text-[#1C1917] mb-2">
                Castelli, palazzi e fortezze
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#292524] list-disc pl-5">
                {voiv.castlesAndPalaces.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h3 className="font-editorial text-base font-bold text-[#1C1917] mb-2">
                Chiese, abbazie e santuari
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#292524] list-disc pl-5">
                {voiv.churchesAndSanctuaries.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h3 className="font-editorial text-base font-bold text-[#1C1917] mb-2">
                Musei e luoghi culturali
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#292524] list-disc pl-5">
                {voiv.museumsAndCulture.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid flex flex-col justify-between gap-3">
              <div>
                <h3 className="font-editorial text-base font-bold text-[#1F4D36] mb-2">
                  Parchi nazionali, parchi paesaggistici e riserve
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-[#292524] list-disc pl-5">
                  {voiv.naturalParksAndReserves.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'nature', voivodeshipId: voiv.id })
                }
                className="no-print self-start text-xs font-semibold text-[#1F4D36] hover:underline cursor-pointer"
              >
                Esplora le aree naturali di {voiv.nameIt} →
              </button>
            </div>
          </div>

          {unescoSites.length > 0 && (
            <div className="border-t border-[#E2DBD0] pt-4 print-break-avoid">
              <h2 className="font-editorial text-xl font-bold text-[#1E3A5F] mb-3">
                Patrimonio Mondiale UNESCO in {voiv.nameIt}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {unescoSites.map((site) => (
                  <div
                    key={site.id}
                    className="bg-white border border-[#CED9E5] rounded-sm p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#1E3A5F] font-semibold">
                        <span>PATRIMONIO UNESCO · {site.year}</span>
                        <span className="capitalize">{site.kind}</span>
                      </div>
                      <h3 className="font-editorial text-base font-bold text-[#1C1917] mt-1 flex flex-wrap items-baseline gap-1.5">
                        <span>{site.officialNameIt}</span>
                        <PolishNameInline
                          namePl={site.officialNamePl}
                          nameIt={site.officialNameIt}
                          size="xs"
                        />
                      </h3>
                      <p className="text-xs sm:text-sm text-[#292524] mt-1.5 leading-relaxed">
                        {site.reason}
                      </p>
                    </div>
                    <div className="no-print pt-2 border-t border-[#E2DBD0] flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ view: 'unesco', siteId: site.id })
                        }
                        className="font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        Apri nella sezione UNESCO →
                      </button>
                      {site.linkedPlaceIds[0] && (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              view: 'place',
                              placeId: site.linkedPlaceIds[0],
                            })
                          }
                          className="font-medium text-[#8B1E2B] hover:underline cursor-pointer"
                        >
                          Scheda monumento →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-[#E2DBD0] pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h2 className="font-editorial text-lg font-bold text-[#1C1917] mb-2">
                Tradizioni, gastronomia e curiosità regionali
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#292524] leading-relaxed list-disc pl-5">
                {voiv.traditionsGastronomy.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h2 className="font-editorial text-lg font-bold text-[#1C1917] mb-2">
                Itinerari consigliati
              </h2>
              <div className="space-y-2.5">
                {recItineraries.map(
                  (it) =>
                    it && (
                      <div
                        key={it.id}
                        className="bg-white border border-[#E2DBD0] rounded-sm p-3"
                      >
                        <div className="text-xs text-[#8B1E2B] font-semibold">
                          {it.durationDays} giorni · {it.theme}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'itineraries', itineraryId: it.id })
                          }
                          className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] hover:text-[#8B1E2B] text-left mt-0.5 cursor-pointer"
                        >
                          {it.title}
                        </button>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
