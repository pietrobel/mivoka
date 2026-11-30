import React, { useMemo, useState } from 'react';
import { Award, BookOpen, Trees } from 'lucide-react';
import { UNESCO_SITES } from '../data/unesco';
import { VOIVODESHIPS, VOIVODESHIP_BY_ID } from '../data/voivodships';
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
  const [selectedId, setSelectedId] = useState<string>(UNESCO_SITES[0]?.id || '');

  const filtered = useMemo(
    () =>
      UNESCO_SITES.filter(
        (s) => kindFilter === 'tutti' || s.kind === kindFilter
      ),
    [kindFilter]
  );

  const activeSite =
    filtered.find((s) => s.id === selectedId) || filtered[0] || UNESCO_SITES[0];

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#1E3A5F]">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lista del Patrimonio Mondiale</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Patrimonio UNESCO della Polonia (17 siti)
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Beni culturali e naturali riconosciuti dall’UNESCO sul territorio polacco, incluse le proprietà transnazionali.
          </p>
        </div>

        <div className="inline-flex flex-wrap border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4] shrink-0">
          {[
            { id: 'tutti', label: `Tutti (${UNESCO_SITES.length})` },
            {
              id: 'culturale',
              label: `Culturale (${
                UNESCO_SITES.filter((s) => s.kind === 'culturale').length
              })`,
            },
            {
              id: 'naturale',
              label: `Naturale (${
                UNESCO_SITES.filter((s) => s.kind === 'naturale').length
              })`,
            },
          ].map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setKindFilter(tab.id as 'tutti' | 'culturale' | 'naturale')
              }
              className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                idx > 0 ? 'border-l border-[#D8D0C3]' : ''
              } ${
                kindFilter === tab.id
                  ? 'bg-[#1E3A5F] text-white'
                  : 'text-[#292524] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Elenco siti UNESCO */}
        <nav
          aria-label="Siti UNESCO"
          className="lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1"
        >
          {filtered.map((site) => {
            const active = site.id === activeSite?.id;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => setSelectedId(site.id)}
                className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#1E3A5F]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1E3A5F]">
                  <span className="tabular-nums">
                    {site.year} · <span className="uppercase">{site.kind}</span>
                  </span>
                  {site.transnational && (
                    <span className="text-[10px] uppercase">Transnazionale</span>
                  )}
                </div>
                <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5 leading-snug">
                  {site.officialNameIt}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Scheda del sito UNESCO selezionato */}
        {activeSite && (
          <article className="lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll bg-white border border-[#CED9E5] rounded-sm p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#E2DBD0] pb-3">
              <div className="flex flex-wrap items-center gap-2 font-semibold text-[#1E3A5F]">
                <span className="tabular-nums">ISCRIZIONE {activeSite.year}</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase">{activeSite.kind}</span>
                {activeSite.transnational && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>TRANSNAZIONALE</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {activeSite.voivodeshipIds.map((vid) => (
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

            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
                {activeSite.officialNameIt}
              </h2>
              <p className="text-xs text-[#5C554E] italic mt-1">
                Denominazione ufficiale UNESCO: {activeSite.officialNameEn}
              </p>
            </div>

            <div className="bg-[#F4F7FA] border border-[#CED9E5] rounded-sm p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A5F] mb-1">
                Motivo del riconoscimento
              </p>
              <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                {activeSite.reason}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
              {activeSite.description}
            </p>

            {activeSite.transnational && (
              <p className="text-xs text-[#1E3A5F] font-medium">
                {activeSite.transnational}
              </p>
            )}

            {activeSite.linkedPlaceIds.length > 0 && (
              <div className="pt-3 border-t border-[#E2DBD0] flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold text-[#5C554E]">
                  Schede collegate:
                </span>
                {activeSite.linkedPlaceIds.map((pid) => {
                  const p = PLACE_BY_ID[pid];
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onNavigate({ view: 'place', placeId: pid })}
                      className="px-2.5 py-1 text-xs font-semibold bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#8B1E2B] hover:border-[#8B1E2B] cursor-pointer"
                    >
                      {p.nameIt} →
                    </button>
                  );
                })}
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

export function NatureView({
  onNavigate,
}: {
  onNavigate: (route: ViewRoute) => void;
}) {
  const allNaturePlaces = useMemo(
    () => PLACES.filter((p) => p.categories.includes('ambientale')),
    []
  );
  const [voivFilter, setVoivFilter] = useState<string>('all');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    allNaturePlaces[0]?.id || ''
  );

  const naturePlaces = useMemo(
    () =>
      voivFilter === 'all'
        ? allNaturePlaces
        : allNaturePlaces.filter((p) => p.voivodeshipId === voivFilter),
    [allNaturePlaces, voivFilter]
  );

  const activePlace =
    naturePlaces.find((p) => p.id === selectedPlaceId) ||
    naturePlaces[0] ||
    allNaturePlaces[0];
  const activeVoiv = activePlace ? VOIVODESHIP_BY_ID[activePlace.voivodeshipId] : null;

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#D3DFD6] rounded-sm px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#1F4D36]">
            <Trees className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Parchi nazionali, riserve, montagne, laghi e coste</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Turismo Naturalistico in Polonia ({naturePlaces.length})
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            23 parchi nazionali ed ecosistemi protetti: dai Monti Tatra alle dune di Słowiński, da Białowieża ai laghi della Masuria.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <label htmlFor="nature-voiv-filter" className="text-xs text-[#5C554E]">
            Voivodato:
          </label>
          <select
            id="nature-voiv-filter"
            value={voivFilter}
            onChange={(e) => setVoivFilter(e.target.value)}
            className="text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm px-2.5 py-1.5 text-[#1C1917]"
          >
            <option value="all">Tutti i voivodati ({allNaturePlaces.length})</option>
            {VOIVODESHIPS.map((v) => {
              const count = allNaturePlaces.filter(
                (p) => p.voivodeshipId === v.id
              ).length;
              if (count === 0) return null;
              return (
                <option key={v.id} value={v.id}>
                  {v.nameIt} ({count})
                </option>
              );
            })}
          </select>
        </div>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Lista luoghi naturalistici */}
        <nav
          aria-label="Aree naturali"
          className="lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1"
        >
          {naturePlaces.map((place) => {
            const voiv = VOIVODESHIP_BY_ID[place.voivodeshipId];
            const active = place.id === activePlace?.id;
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => setSelectedPlaceId(place.id)}
                className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#1F4D36]'
                    : 'bg-[#F7F4EE] border-[#D3DFD6] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1F4D36]">
                  <span className="truncate">
                    {PLACE_TYPE_LABELS[place.type]} · {voiv?.nameIt}
                  </span>
                  {place.stars > 0 && (
                    <span className="text-[#8B1E2B] shrink-0">
                      {place.stars === 2 ? '★★' : '★'}
                    </span>
                  )}
                </div>
                <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5 leading-snug">
                  {place.nameIt}
                </div>
                <div className="text-[11px] text-[#5C554E] truncate">
                  {place.namePl}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Anteprima completa dell'area naturale selezionata */}
        {activePlace && (
          <article className="lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll bg-white border border-[#D3DFD6] rounded-sm p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DBD0] pb-3">
              <div>
                <span className="text-xs font-semibold text-[#1F4D36] uppercase tracking-wider">
                  {PLACE_TYPE_LABELS[activePlace.type]} · {activeVoiv?.nameIt}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
                  {activePlace.nameIt}
                </h2>
                <p className="text-xs text-[#5C554E]">{activePlace.namePl}</p>
              </div>
              <StarBadge stars={activePlace.stars} />
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              <p>{activePlace.description.presentation}</p>
              <p className="text-[#433E39]">
                {activePlace.description.visitExperience}
              </p>
            </div>

            {activePlace.highlights && activePlace.highlights.length > 0 && (
              <div className="bg-[#EEF3EF] border border-[#D3DFD6] rounded-sm p-4 space-y-2">
                <h3 className="font-editorial text-base font-bold text-[#1F4D36]">
                  Punti naturalistici salienti
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#1F3A2B] list-disc pl-5">
                  {activePlace.highlights.slice(0, 3).map((h, i) => (
                    <li key={i}>
                      <strong>{h.title}:</strong> {h.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
              <CategoryMetadata categories={activePlace.categories} />
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'place', placeId: activePlace.id })
                }
                className="px-4 py-2 text-xs font-semibold bg-[#1F4D36] text-white rounded-sm hover:bg-[#163827] cursor-pointer"
              >
                Apri scheda ambientale completa →
              </button>
            </div>
          </article>
        )}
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
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Approfondimenti storici e culturali</span>
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
          Comprendere la Polonia
        </h1>
        <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
          Saggi per leggere le stratificazioni storiche, architettoniche e religiose polacche, distinguendo fatti documentati e leggende.
        </p>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <nav
          aria-label="Temi culturali"
          className="lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1"
        >
          {CULTURAL_ESSAYS.map((item) => {
            const active = item.id === essay.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`w-full text-left p-3.5 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#8B1E2B]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="text-[11px] text-[#8B1E2B] font-semibold">
                  {item.eraOrTheme}
                </div>
                <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5">
                  {item.topic}
                </div>
              </button>
            );
          })}
        </nav>

        <article className="lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              {essay.topic} · {essay.eraOrTheme}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
              {essay.title}
            </h2>
            <p className="text-sm sm:text-base text-[#433E39] mt-2 leading-relaxed font-medium">
              {essay.lead}
            </p>
          </div>

          <div className="space-y-4 border-t border-[#E2DBD0] pt-4">
            {essay.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={`text-sm sm:text-base text-[#292524] leading-relaxed ${
                  idx === 0 ? 'drop-cap' : ''
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          {essay.factsVsLegends && essay.factsVsLegends.length > 0 && (
            <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-3">
              <h3 className="font-editorial text-base font-bold text-[#1C1917]">
                Storia documentata e leggende locali a confronto
              </h3>
              {essay.factsVsLegends.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm pt-2 border-t border-[#E2DBD0] first:border-t-0 first:pt-0"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                      Fatto storico documentato
                    </p>
                    <p className="text-[#292524] leading-relaxed">{item.fact}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6B16] mb-1">
                      Tradizione / Leggenda
                    </p>
                    <p className="text-[#292524] leading-relaxed">{item.legend}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#E2DBD0] pt-3 flex flex-wrap gap-3 text-xs">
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
