import React, { useState } from 'react';
import { Award, BookOpen, Trees } from 'lucide-react';
import { UNESCO_SITES } from '../data/unesco';
import { VOIVODESHIP_BY_ID } from '../data/voivodships';
import { PLACES, PLACE_BY_ID } from '../data/places';
import { CULTURAL_ESSAYS } from '../data/culture';
import { CITY_BY_ID } from '../data/cities';
import { ViewRoute } from '../types/guide';
import {
  CategoryMetadata,
  PLACE_TYPE_LABELS,
  StarBadge,
} from '../components/EditorialBadges';

export function UnescoView({
  onNavigate,
}: {
  onNavigate: (route: ViewRoute) => void;
}) {
  const [kindFilter, setKindFilter] = useState<'tutti' | 'culturale' | 'naturale'>('tutti');

  const filtered = UNESCO_SITES.filter(
    (s) => kindFilter === 'tutti' || s.kind === kindFilter
  );

  return (
    <div className="space-y-8">
      <header className="border-b border-[#E2DBD0] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1E3A5F]">
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>Lista del Patrimonio Mondiale</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
          Patrimonio UNESCO della Polonia (17 siti)
        </h1>
        <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-3xl leading-relaxed">
          Elenco sistematico di tutti i beni culturali e naturali riconosciuti dall’UNESCO sul territorio polacco, incluse le proprietà transnazionali condivise con i Paesi confinanti. La distinzione UNESCO è separata dalla valutazione turistica a stelle.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'tutti', label: `Tutti (${UNESCO_SITES.length})` },
            {
              id: 'culturale',
              label: `Patrimonio Culturale (${
                UNESCO_SITES.filter((s) => s.kind === 'culturale').length
              })`,
            },
            {
              id: 'naturale',
              label: `Patrimonio Naturale (${
                UNESCO_SITES.filter((s) => s.kind === 'naturale').length
              })`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setKindFilter(tab.id as 'tutti' | 'culturale' | 'naturale')
              }
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                kindFilter === tab.id
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-white text-[#292524] border-[#D8D0C3] hover:bg-[#F2EEE6]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="space-y-5">
        {filtered.map((site) => (
          <article
            key={site.id}
            className="bg-white border border-[#CED9E5] rounded-sm p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 font-semibold text-[#1E3A5F]">
                <span className="tabular-nums">ISCRIZIONE {site.year}</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase">{site.kind}</span>
                {site.transnational && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>TRANSNAZIONALE</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {site.voivodeshipIds.map((vid) => (
                  <button
                    key={vid}
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'voivodeship', voivodeshipId: vid })
                    }
                    className="text-xs font-medium text-[#8B1E2B] hover:underline cursor-pointer"
                  >
                    {VOIVODESHIP_BY_ID[vid]?.nameIt}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
              {site.officialNameIt}
            </h2>
            <p className="text-xs text-[#5C554E] italic">
              Denominazione ufficiale UNESCO: {site.officialNameEn}
            </p>
            <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
              <strong className="text-[#1C1917]">Motivo del riconoscimento: </strong>
              {site.reason}
            </p>
            <p className="text-sm text-[#433E39] leading-relaxed">
              {site.description}
            </p>
            {site.transnational && (
              <p className="text-xs text-[#1E3A5F] font-medium">
                {site.transnational}
              </p>
            )}

            {site.linkedPlaceIds.length > 0 && (
              <div className="pt-3 border-t border-[#E2DBD0] flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-[#5C554E]">
                  Schede collegate:
                </span>
                {site.linkedPlaceIds.map((pid) => {
                  const p = PLACE_BY_ID[pid];
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onNavigate({ view: 'place', placeId: pid })}
                      className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                    >
                      {p.nameIt} →
                    </button>
                  );
                })}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function NatureView({
  onNavigate,
}: {
  onNavigate: (route: ViewRoute) => void;
}) {
  const naturePlaces = PLACES.filter((p) =>
    p.categories.includes('ambientale')
  );

  return (
    <div className="space-y-8">
      <header className="border-b border-[#E2DBD0] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1F4D36]">
          <Trees className="w-4 h-4" aria-hidden="true" />
          <span>Parchi nazionali, riserve, montagne, laghi e coste</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
          Turismo Naturalistico in Polonia
        </h1>
        <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-3xl leading-relaxed">
          La Polonia possiede 23 parchi nazionali e straordinari ecosistemi protetti: dalle vette alpine granitiche dei Monti Tatra alle grandi dune mobili baltiche di Słowiński, dalle foreste primarie di Białowieża alle torbiere della Biebrza fino ai Grandi Laghi della Masuria e ai crinali dei Bieszczady.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {naturePlaces.map((place) => {
          const voiv = VOIVODESHIP_BY_ID[place.voivodeshipId];
          return (
            <article
              key={place.id}
              className="bg-white border border-[#D3DFD6] rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#1F4D36] uppercase tracking-wider">
                    {PLACE_TYPE_LABELS[place.type]} · {voiv?.nameIt}
                  </span>
                  <StarBadge stars={place.stars} />
                </div>

                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917]">
                  {place.nameIt}
                </h2>
                <p className="text-xs text-[#5C554E] mt-0.5">{place.namePl}</p>

                <p className="text-sm text-[#292524] mt-3 leading-relaxed">
                  {place.description.presentation}
                </p>
                <p className="text-sm text-[#433E39] mt-2 leading-relaxed line-clamp-3">
                  {place.description.visitExperience}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <CategoryMetadata categories={place.categories} />
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'place', placeId: place.id })
                  }
                  className="text-xs font-semibold text-[#1F4D36] hover:underline cursor-pointer"
                >
                  Apri scheda ambientale completa →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function CultureView({
  initialEssayId,
  onNavigate,
}: {
  initialEssayId?: string;
  onNavigate: (route: ViewRoute) => void;
}) {
  const [activeId, setActiveId] = useState(
    initialEssayId || CULTURAL_ESSAYS[0].id
  );
  const essay =
    CULTURAL_ESSAYS.find((e) => e.id === activeId) || CULTURAL_ESSAYS[0];

  return (
    <div className="space-y-8">
      <header className="border-b border-[#E2DBD0] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Approfondimenti storici e culturali</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
          Comprendere la Polonia
        </h1>
        <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-3xl leading-relaxed">
          Saggi introduttivi per leggere le stratificazioni storiche, architettoniche, religiose e civili dei territori polacchi, distinguendo sempre i fatti storicamente documentati dalle tradizioni leggendarie.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <nav
          aria-label="Temi culturali"
          className="lg:col-span-4 space-y-2"
        >
          {CULTURAL_ESSAYS.map((item) => {
            const active = item.id === essay.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`w-full text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#8B1E2B]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="text-xs text-[#8B1E2B] font-semibold">
                  {item.eraOrTheme}
                </div>
                <div className="font-editorial font-bold text-base text-[#1C1917] mt-0.5">
                  {item.topic}
                </div>
              </button>
            );
          })}
        </nav>

        <article className="lg:col-span-8 bg-white border border-[#E2DBD0] rounded-sm p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              {essay.topic} · {essay.eraOrTheme}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
              {essay.title}
            </h2>
            <p className="text-base text-[#433E39] mt-3 leading-relaxed font-medium">
              {essay.lead}
            </p>
          </div>

          <div className="space-y-4 border-t border-[#E2DBD0] pt-5">
            {essay.paragraphs.map((p, idx) => (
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

          {essay.factsVsLegends && essay.factsVsLegends.length > 0 && (
            <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-5 space-y-4">
              <h3 className="font-editorial text-lg font-bold text-[#1C1917]">
                Storia documentata e leggende locali a confronto
              </h3>
              {essay.factsVsLegends.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-2 border-t border-[#E2DBD0] first:border-t-0 first:pt-0"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                      Fatto storico documentato
                    </p>
                    <p className="text-[#292524] leading-relaxed">{item.fact}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B16] mb-1">
                      Tradizione / Leggenda
                    </p>
                    <p className="text-[#292524] leading-relaxed">{item.legend}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#E2DBD0] pt-4 flex flex-wrap gap-3 text-xs">
            <span className="font-semibold text-[#5C554E]">
              Località collegate:
            </span>
            {essay.relatedCityIds.map((cid) => {
              const c = CITY_BY_ID[cid];
              if (!c) return null;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => onNavigate({ view: 'city', cityId: cid })}
                  className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  {c.nameIt}
                </button>
              );
            })}
            {essay.relatedPlaceIds.slice(0, 3).map((pid) => {
              const p = PLACE_BY_ID[pid];
              if (!p) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onNavigate({ view: 'place', placeId: pid })}
                  className="font-medium text-[#433E39] hover:text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  · {p.nameIt}
                </button>
              );
            })}
          </div>
        </article>
      </div>
    </div>
  );
}
