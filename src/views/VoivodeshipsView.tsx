import React from 'react';
import { Heart, MapPin, Printer } from 'lucide-react';
import { VOIVODESHIPS, VOIVODESHIP_BY_ID } from '../data/voivodships';
import { CITY_BY_ID } from '../data/cities';
import { getPlacesByVoivodeship } from '../data/places';
import { UNESCO_SITES } from '../data/unesco';
import { ITINERARIES } from '../data/itineraries';
import { ViewRoute } from '../types/guide';
import {
  CategoryMetadata,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from '../components/EditorialBadges';
import { MAP_VIEWBOX, VOIVODATE_SVG_PATHS } from '../data/polandMapPaths';
import { PhotoGallery } from '../components/PhotoGallery';
import { resolveEntityMedia } from '../data/photos';

export function VoivodeshipsIndexView({
  onNavigate,
}: {
  onNavigate: (route: ViewRoute) => void;
}) {
  return (
    <div className="space-y-8">
      <header className="border-b border-[#E2DBD0] pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
          Suddivisione amministrativa e geografica
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
          I 16 Voivodati della Polonia
        </h1>
        <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-3xl leading-relaxed">
          Ogni voivodato (województwo) dispone di una pagina monografica autonoma con geografia, storia, città principali, borghi storici, castelli, chiese, musei, siti UNESCO, aree naturali, tradizioni gastronomiche e itinerari.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {VOIVODESHIPS.map((v, idx) => {
          const regionPlaces = getPlacesByVoivodeship(v.id);
          const localityCount = new Set([
            ...v.mainCities,
            ...regionPlaces.map((p) => p.cityId),
          ]).size;
          return (
            <article
              key={v.id}
              className="bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#8B1E2B] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#5C554E]">
                  <span className="tabular-nums font-medium">
                    {String(idx + 1).padStart(2, '0')} · {v.namePl}
                  </span>
                  <span className="tabular-nums">
                    {v.areaKm2.toLocaleString('it-IT')} km²
                  </span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#1C1917] mt-1">
                  {v.nameIt}
                </h2>
                <p className="text-xs text-[#8B1E2B] font-medium mt-0.5">
                  Capoluogo: {v.capital}
                </p>
                <p className="text-sm text-[#292524] mt-3 leading-relaxed">
                  {v.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#5C554E]">
                  {localityCount} località · {regionPlaces.length} schede ·{' '}
                  {v.unescoIds.length} siti UNESCO
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'voivodeship', voivodeshipId: v.id })
                  }
                  className="px-3.5 py-2 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
                >
                  Apri monografia regionale
                </button>
              </div>
            </article>
          );
        })}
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

export function VoivodeshipDetailView({
  voivodeshipId,
  onNavigate,
  isFavorite,
  onToggleFavorite,
}: VoivodeshipDetailViewProps) {
  const voiv = VOIVODESHIP_BY_ID[voivodeshipId];
  if (!voiv) {
    return (
      <div className="py-12 text-center">
        <p className="text-base text-[#5C554E]">Voivodato non trovato.</p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'voivodeships' })}
          className="mt-4 text-sm font-semibold text-[#8B1E2B] hover:underline"
        >
          Torna all’elenco dei voivodati
        </button>
      </div>
    );
  }

  const voivIndex = VOIVODESHIPS.findIndex((v) => v.id === voiv.id);
  const prevVoiv =
    voivIndex > 0 ? VOIVODESHIPS[voivIndex - 1] : VOIVODESHIPS[VOIVODESHIPS.length - 1];
  const nextVoiv =
    voivIndex >= 0 && voivIndex < VOIVODESHIPS.length - 1
      ? VOIVODESHIPS[voivIndex + 1]
      : VOIVODESHIPS[0];

  const places = getPlacesByVoivodeship(voiv.id);
  const allCityIdsInVoiv = Array.from(
    new Set([...voiv.mainCities, ...places.map((p) => p.cityId)])
  );
  const cities = allCityIdsInVoiv
    .map((id) => CITY_BY_ID[id])
    .filter(Boolean);
  const placesByCityId = cities.map((c) => ({
    city: c,
    items: places.filter((p) => p.cityId === c.id),
  }));
  const unescoSites = UNESCO_SITES.filter((u) =>
    u.voivodeshipIds.includes(voiv.id)
  );
  const recItineraries = voiv.recommendedItineraryIds
    .map((id) => ITINERARIES.find((it) => it.id === id))
    .filter(Boolean);

  return (
    <article className="print-container space-y-10">
      {/* Intestazione dedicata alla stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Guida Turistica della Polonia</span>
          <span>
            Voivodato: {voiv.nameIt} ({voiv.namePl})
          </span>
        </div>
      </div>

      {/* Barra superiore azioni */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-[#5C554E]">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'voivodeships' })}
            className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Tutti i voivodati
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() =>
              onNavigate({ view: 'map', highlightVoivodeshipId: voiv.id })
            }
            className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Vedi sulla mappa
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-sm font-medium transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Nei preferiti' : 'Salva regione'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stampa PDF</span>
          </button>
        </div>
      </div>

      {/* Hero regionale + sagoma cartografica di posizione */}
      <header className="border-b border-[#E2DBD0] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Voivodato · {voiv.namePl}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#1C1917] mt-1.5">
            {voiv.nameIt}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5C554E]">
            <span>Capoluogo: <strong className="text-[#1C1917]">{voiv.capital}</strong></span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Superficie: {voiv.areaKm2.toLocaleString('it-IT')} km²
            </span>
            <span aria-hidden="true">·</span>
            <span>{cities.length} località principali</span>
          </div>
          <p className="text-base sm:text-lg text-[#292524] mt-4 leading-relaxed">
            {voiv.summary}
          </p>
        </div>

        {/* Mini-mappa di localizzazione geografica */}
        <div className="lg:col-span-4 bg-white border border-[#E2DBD0] rounded-sm p-3 print-break-avoid">
          <svg
            viewBox={MAP_VIEWBOX}
            className="w-full h-auto max-h-[210px]"
            role="img"
            aria-label={`Posizione di ${voiv.nameIt} in Polonia`}
          >
            {VOIVODESHIPS.map((region) => {
              const geom = VOIVODATE_SVG_PATHS[region.id];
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
          <p className="text-[11px] text-center text-[#5C554E] mt-1">
            Collocazione geografica di {voiv.nameIt}
          </p>
        </div>
      </header>

      {/* Galleria fotografica rappresentativa del voivodato */}
      {(() => {
        const media = resolveEntityMedia('voivodeship', voiv.id, voiv);
        return (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-[#E2DBD0] pb-8">
            <div className="lg:col-span-7">
              <PhotoGallery
                mainPhoto={media.mainPhoto}
                galleryPhotos={media.galleryPhotos}
                instagramUrl={media.instagramUrl}
                titleIt={voiv.nameIt}
                titlePl={voiv.namePl}
                subtitle={`Voivodato · Capoluogo ${voiv.capital}`}
                aspectClass="responsive-frame"
              />
            </div>
            <div className="lg:col-span-5 space-y-3 text-sm text-[#433E39]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                Immagini rappresentative di {voiv.nameIt}
              </p>
              <p className="leading-relaxed">
                Selezione fotografica documentaria dedicata ai luoghi storici, architettonici e naturalistici più rappresentativi del voivodato. Le immagini principali di riferimento sono disponibili anche in modalità offline; le fotografie aggiuntive vengono caricate da Wikimedia Commons quando è attiva una connessione.
              </p>
            </div>
          </section>
        );
      })()}

      {/* Presentazione geografica e storica + Caratteristiche del territorio */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
            Profilo geografico e storico
          </h2>
          {voiv.geographyAndHistory.map((p, idx) => (
            <p
              key={idx}
              className={`text-base text-[#292524] leading-relaxed ${
                idx === 0 ? 'drop-cap' : ''
              }`}
            >
              {p}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
            <h3 className="font-editorial text-lg font-bold text-[#1C1917] mb-3">
              Caratteristiche del territorio
            </h3>
            <ul className="space-y-2 text-sm text-[#292524] leading-relaxed list-disc pl-5">
              {voiv.territoryFeatures.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#EEF3EF] border border-[#D3DFD6] rounded-sm p-5 print-break-avoid">
            <h3 className="font-editorial text-lg font-bold text-[#1F4D36] mb-2">
              Paesaggi, montagne, laghi e foreste
            </h3>
            <p className="text-sm text-[#1F3A2B] leading-relaxed">
              {voiv.landscapes}
            </p>
          </div>
        </div>
      </section>

      {/* Città principali della regione */}
      <section className="border-t border-[#E2DBD0] pt-8">
        <h2 className="font-editorial text-2xl font-bold text-[#1C1917] mb-4">
          Città principali e località approfondite
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cities.map((city) => (
            <article
              key={city.id}
              className="bg-white border border-[#E2DBD0] rounded-sm p-5 flex flex-col justify-between gap-3 print-break-avoid"
            >
              <div>
                <div className="text-xs text-[#5C554E]">
                  {city.namePl} · {city.recommendedDuration}
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#1C1917] mt-1">
                  {city.nameIt}
                </h3>
                <p className="text-sm text-[#292524] mt-2 leading-relaxed">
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
      </section>

      {/* Centri storici e borghi meno noti */}
      <section className="border-t border-[#E2DBD0] pt-8 print-break-avoid">
        <h2 className="font-editorial text-2xl font-bold text-[#1C1917] mb-4">
          Centri storici e borghi di interesse
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {voiv.historicTowns.map((town) => (
            <div
              key={town.nameIt}
              className="bg-white border border-[#E2DBD0] rounded-sm p-4"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8B1E2B] shrink-0" aria-hidden="true" />
                <h3 className="font-editorial font-bold text-base text-[#1C1917]">
                  {town.nameIt}
                </h3>
              </div>
              <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed">
                {town.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Schede monumento della regione raggruppate per città/zona con inizio su pagina nuova in stampa A4 */}
      <section className="border-t border-[#E2DBD0] pt-8 space-y-6">
        <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
          Luoghi ed edifici per città e area geografica ({places.length})
        </h2>

        {placesByCityId
          .filter((group) => group.items.length > 0)
          .map((group) => (
            <div key={group.city.id} className="print-city-section space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2DBD0] pb-1.5">
                <h3 className="font-editorial text-xl font-bold text-[#8B1E2B]">
                  {group.city.nameIt}{' '}
                  <span className="text-sm font-normal text-[#5C554E]">
                    ({group.city.namePl})
                  </span>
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
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print-break-avoid"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'place', placeId: p.id })
                          }
                          className="font-editorial text-lg font-bold text-[#1C1917] hover:text-[#8B1E2B] text-left cursor-pointer"
                        >
                          {p.nameIt}
                        </button>
                        {p.stars > 0 && (
                          <span className="text-sm font-bold text-[#8B1E2B]" aria-hidden="true">
                            {p.stars === 2 ? '★★' : '★'}
                          </span>
                        )}
                        {p.unesco && <UnescoInsignia compact />}
                        {p.verificationNote && (
                          <VerificationNotice note={p.verificationNote} compact />
                        )}
                      </div>
                      <div className="text-xs text-[#5C554E] mt-1 flex flex-wrap items-center gap-2">
                        <span>{p.namePl}</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.zone}</span>
                        <span aria-hidden="true">·</span>
                        <CategoryMetadata categories={p.categories} />
                      </div>
                      {p.verificationNote && (
                        <p className="text-xs text-[#7C4A03] mt-1">
                          Nota: {p.verificationNote}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <StarBadge stars={p.stars} />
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
              Rimandi geografici in altri voivodati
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

      {/* Patrimonio dettagliato per tipologie */}
      <section className="border-t border-[#E2DBD0] pt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h3 className="font-editorial text-lg font-bold text-[#1C1917] mb-2.5">
            Castelli, palazzi e fortezze
          </h3>
          <ul className="space-y-1.5 text-sm text-[#292524] list-disc pl-5">
            {voiv.castlesAndPalaces.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h3 className="font-editorial text-lg font-bold text-[#1C1917] mb-2.5">
            Chiese, abbazie e santuari
          </h3>
          <ul className="space-y-1.5 text-sm text-[#292524] list-disc pl-5">
            {voiv.churchesAndSanctuaries.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h3 className="font-editorial text-lg font-bold text-[#1C1917] mb-2.5">
            Musei e luoghi culturali
          </h3>
          <ul className="space-y-1.5 text-sm text-[#292524] list-disc pl-5">
            {voiv.museumsAndCulture.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h3 className="font-editorial text-lg font-bold text-[#1F4D36] mb-2.5">
            Parchi nazionali, parchi paesaggistici e riserve
          </h3>
          <ul className="space-y-1.5 text-sm text-[#292524] list-disc pl-5">
            {voiv.naturalParksAndReserves.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Siti UNESCO della regione */}
      {unescoSites.length > 0 && (
        <section className="border-t border-[#E2DBD0] pt-8 print-break-avoid">
          <h2 className="font-editorial text-2xl font-bold text-[#1E3A5F] mb-4">
            Patrimonio Mondiale UNESCO in {voiv.nameIt}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unescoSites.map((site) => (
              <div
                key={site.id}
                className="bg-white border border-[#CED9E5] rounded-sm p-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#1E3A5F] font-semibold">
                  <span>PATRIMONIO UNESCO · {site.year}</span>
                  <span className="capitalize">{site.kind}</span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-1.5">
                  {site.officialNameIt}
                </h3>
                <p className="text-sm text-[#292524] mt-2 leading-relaxed">
                  {site.reason}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tradizioni, gastronomia e itinerari consigliati */}
      <section className="border-t border-[#E2DBD0] pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h2 className="font-editorial text-xl font-bold text-[#1C1917] mb-3">
            Tradizioni, gastronomia e curiosità regionali
          </h2>
          <ul className="space-y-2 text-sm text-[#292524] leading-relaxed list-disc pl-5">
            {voiv.traditionsGastronomy.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
          <h2 className="font-editorial text-xl font-bold text-[#1C1917] mb-3">
            Itinerari consigliati
          </h2>
          <div className="space-y-3">
            {recItineraries.map(
              (it) =>
                it && (
                  <div
                    key={it.id}
                    className="bg-white border border-[#E2DBD0] rounded-sm p-3.5"
                  >
                    <div className="text-xs text-[#8B1E2B] font-semibold">
                      {it.durationDays} giorni · {it.theme}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ view: 'itineraries', itineraryId: it.id })
                      }
                      className="font-editorial font-bold text-base text-[#1C1917] hover:text-[#8B1E2B] text-left mt-0.5 cursor-pointer"
                    >
                      {it.title}
                    </button>
                  </div>
                )
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
