import React from 'react';
import { Award, BookOpen, Compass, Map as MapIcon, Route, Trees } from 'lucide-react';
import { CITY_BY_ID } from '../data/cities';
import { PLACES, getPlacesByCity } from '../data/places';
import { VOIVODESHIPS } from '../data/voivodships';
import { UNESCO_SITES } from '../data/unesco';
import { ITINERARIES } from '../data/itineraries';
import { PolandMap } from '../components/PolandMap';
import { PlaceVisual } from '../components/EditorialBadges';
import { resolveEntityMedia } from '../data/photos';
import { TripDay, ViewRoute } from '../types/guide';

interface HomeViewProps {
  onNavigate: (route: ViewRoute) => void;
  personalTripDays: TripDay[];
}

export function HomeView({ onNavigate, personalTripDays }: HomeViewProps) {
  const varsavia = CITY_BY_ID['varsavia'];
  const breslavia = CITY_BY_ID['breslavia'];
  const cracovia = CITY_BY_ID['cracovia'];
  const danzica = CITY_BY_ID['danzica'];
  const featuredCities = [varsavia, breslavia, cracovia, danzica].filter(Boolean);

  return (
    <div className="space-y-14">
      {/* Testata editoriale di apertura */}
      <section className="border-b border-[#E2DBD0] pb-10 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
              Atlante culturale, naturalistico e storico · Polonia
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1917] mt-2 leading-[1.12] [text-wrap:balance]">
              Mivoka, la guida italiana per conoscere e attraversare la Polonia
            </h1>
            <p className="text-base sm:text-lg text-[#433E39] mt-4 leading-relaxed max-w-3xl">
              Sedici voivodati, città reali e borghi di frontiera, monumenti valutati con rigore editoriale, i siti Patrimonio Mondiale UNESCO, grandi parchi naturali dai Tatra al Baltico e uno spazio personale per costruire il proprio itinerario di viaggio, consultabile anche offline.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'map' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
            >
              <MapIcon className="w-4 h-4" aria-hidden="true" />
              <span>Apri mappa interattiva</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'explore' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Indice e filtri</span>
            </button>
          </div>
        </div>

        {/* Indicatori essenziali in striscia orizzontale pulita */}
        <div className="mt-8 pt-6 border-t border-[#E2DBD0] grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#1C1917]">
              16
            </p>
            <p className="text-xs text-[#5C554E] mt-0.5">
              Voivodati con monografia e confini reali
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#1C1917]">
              {PLACES.length}
            </p>
            <p className="text-xs text-[#5C554E] mt-0.5">
              Schede monumentali, sacre e ambientali
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#1C1917]">
              {UNESCO_SITES.length}
            </p>
            <p className="text-xs text-[#5C554E] mt-0.5">
              Siti polacchi e transnazionali UNESCO
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#1C1917]">
              {ITINERARIES.length}
            </p>
            <p className="text-xs text-[#5C554E] mt-0.5">
              Itinerari tematici pronti e personalizzabili
            </p>
          </div>
        </div>
      </section>

      {/* Quattro destinazioni iniziali di partenza: Varsavia, Breslavia, Cracovia e Danzica */}
      <section aria-labelledby="featured-cities-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
              Destinazioni di partenza
            </p>
            <h2
              id="featured-cities-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1"
            >
              Varsavia, Breslavia, Cracovia e Danzica: quattro grandi capitali culturali
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'cities' })}
            className="text-sm font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Tutte le città e località →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {featuredCities.map((city) => {
            const media = resolveEntityMedia('city', city.id, city);
            const regionLabel =
              city.id === 'varsavia'
                ? 'Masovia'
                : city.id === 'cracovia'
                ? 'Piccola Polonia'
                : city.id === 'danzica'
                ? 'Pomerania'
                : 'Bassa Slesia';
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
                className="bg-white border border-[#E2DBD0] rounded-sm p-5 flex flex-col justify-between gap-5"
              >
                <div>
                  <PlaceVisual
                    photo={media.mainPhoto}
                    imageCaption={media.mainPhoto?.caption || city.imageCaption}
                    titleIt={city.nameIt}
                    titlePl={city.namePl}
                    aspectClass="responsive-frame"
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5C554E]">
                    <span>{city.namePl}</span>
                    <span aria-hidden="true">·</span>
                    <span>{regionLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{city.recommendedDuration}</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#1C1917] mt-1.5">
                    {city.nameIt}
                  </h3>
                  <p className="text-sm text-[#292524] mt-2.5 leading-relaxed">
                    {city.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#5C554E] tabular-nums">
                    {mergedZonesCount} zone · {mergedIds.size} schede
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'city', cityId: city.id })}
                    className="px-3.5 py-2 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
                  >
                    Apri {city.nameIt}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mappa generale della Polonia immediatamente accessibile */}
      <section aria-labelledby="home-map-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
              Cartografia interattiva
            </p>
            <h2
              id="home-map-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1"
            >
              I 16 voivodati e i poli culturali e naturali
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'map' })}
            className="text-sm font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Schermo intero mappa →
          </button>
        </div>

        <PolandMap
          onNavigate={onNavigate}
          personalTripDays={personalTripDays}
        />
      </section>

      {/* Percorsi tematici di approfondimento */}
      <section aria-labelledby="thematic-pillars-heading">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Approfondimenti ed esplorazione
          </p>
          <h2
            id="thematic-pillars-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1"
          >
            Comprendere e organizzare il viaggio
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'unesco' })}
            className="text-left bg-white border border-[#E2DBD0] rounded-sm p-5 hover:border-[#1E3A5F] transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <Award className="w-5 h-5 text-[#1E3A5F]" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-3">
                Patrimonio UNESCO
              </h3>
              <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed">
                Tutti i 17 beni iscritti in Polonia, incluse le proprietà transnazionali e le schede critiche sui motivi del riconoscimento.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#1E3A5F]">
              Esplora i siti UNESCO →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'nature' })}
            className="text-left bg-white border border-[#E2DBD0] rounded-sm p-5 hover:border-[#1F4D36] transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <Trees className="w-5 h-5 text-[#1F4D36]" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-3">
                Turismo Naturalistico
              </h3>
              <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed">
                Parchi nazionali, Monti Tatra, dune mobili baltiche, Masuria, foreste primarie di Białowieża, Biebrza e Bieszczady.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#1F4D36]">
              Scopri le aree naturali →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'culture' })}
            className="text-left bg-white border border-[#E2DBD0] rounded-sm p-5 hover:border-[#8B1E2B] transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <BookOpen className="w-5 h-5 text-[#8B1E2B]" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-3">
                Storia e Cultura
              </h3>
              <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed">
                Dinastie, architettura gotica e rinascimentale, storia ebraica, Novecento, Solidarność, tradizioni e leggende a confronto con i fatti.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#8B1E2B]">
              Leggi gli approfondimenti →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'itineraries' })}
            className="text-left bg-white border border-[#E2DBD0] rounded-sm p-5 hover:border-[#8B1E2B] transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <Route className="w-5 h-5 text-[#8B1E2B]" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-bold text-[#1C1917] mt-3">
                Itinerari e Mio Viaggio
              </h3>
              <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed">
                Undici percorsi tematici importabili nel pianificatore personale giorno per giorno, pronti per la stampa A4.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#8B1E2B]">
              Vedi tutti gli itinerari →
            </span>
          </button>
        </div>
      </section>

      {/* Indice rapido dei 16 voivodati */}
      <section className="border-t border-[#E2DBD0] pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
          <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
            I 16 Voivodati della Polonia
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'voivodeships' })}
            className="text-sm font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Scheda comparativa delle regioni →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {VOIVODESHIPS.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() =>
                onNavigate({ view: 'voivodeship', voivodeshipId: v.id })
              }
              className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm px-4 py-3 transition-colors cursor-pointer"
            >
              <div className="text-xs text-[#5C554E] tabular-nums">
                {String(idx + 1).padStart(2, '0')} · {v.namePl}
              </div>
              <div className="font-editorial font-bold text-base text-[#1C1917] mt-0.5">
                {v.nameIt}
              </div>
              <div className="text-xs text-[#5C554E] mt-1">
                Capoluogo: {v.capital}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
