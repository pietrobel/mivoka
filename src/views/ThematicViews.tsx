import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Accessibility,
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  Clock,
  Crosshair,
  ExternalLink,
  Info,
  MapPin,
  Search,
  Train,
  Trees,
} from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { resolveEntityMedia } from '../data/photos';
import { ViewRoute } from '../types/guide';
import {
  CategoryMetadata,
  PLACE_TYPE_LABELS,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from '../components/EditorialBadges';
import { PhotoGallery } from '../components/PhotoGallery';
import {
  PolandLocationsMap,
  PolandMapMarker,
} from '../components/PolandLocationsMap';
import { PolishNameInline } from '../components/PolishNameBadge';

function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l');
}

function scrollPanelToTop(el: HTMLElement | null) {
  el?.scrollTo({ top: 0, behavior: 'auto' });
  if (typeof window !== 'undefined' && window.innerWidth < 1024) {
    document.querySelector('main')?.scrollTo({ top: 0, behavior: 'auto' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function UnescoView({
  initialSiteId,
  onNavigate,
}: {
  initialSiteId?: string;
  onNavigate: (route: ViewRoute) => void;
}) {
  const { activeCountry, unescoSites, placeById, cityById, voivodeshipById } =
    useGuide();
  const [kindFilter, setKindFilter] = useState<'tutti' | 'culturale' | 'naturale'>('tutti');
  const [selectedId, setSelectedId] = useState<string>(
    initialSiteId || unescoSites[0]?.id || ''
  );
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [mobileShowDetail, setMobileShowDetail] = useState(Boolean(initialSiteId));
  const detailPaneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setKindFilter('tutti');
    setSelectedId(initialSiteId || unescoSites[0]?.id || '');
    setMobileShowDetail(Boolean(initialSiteId));
    setFocusTrigger((t) => t + 1);
  }, [activeCountry.id, initialSiteId, unescoSites]);

  const filtered = useMemo(
    () =>
      unescoSites.filter(
        (s) => kindFilter === 'tutti' || s.kind === kindFilter
      ),
    [unescoSites, kindFilter]
  );

  const activeSite =
    filtered.find((s) => s.id === selectedId) || filtered[0] || unescoSites[0];

  const handleSelectSite = (siteId: string) => {
    setSelectedId(siteId);
    setFocusTrigger((t) => t + 1);
    setMobileShowDetail(true);
    requestAnimationFrame(() => scrollPanelToTop(detailPaneRef.current));
  };

  const mapMarkers = useMemo<PolandMapMarker[]>(() => {
    const out: PolandMapMarker[] = [];
    for (const site of filtered) {
      const siteNumber = unescoSites.findIndex((u) => u.id === site.id) + 1;
      for (const pid of site.linkedPlaceIds) {
        const place = placeById[pid];
        if (!place) continue;
        const city = cityById[place.cityId];
        const starsLabel =
          place.stars === 2 ? '★★' : place.stars === 1 ? '★' : '';
        out.push({
          id: place.id,
          lat: place.lat,
          lon: place.lon,
          title: place.nameIt,
          subtitle: `${String(siteNumber).padStart(2, '0')} · ${site.officialNameIt} (${site.year})`,
          badgeText: [city?.nameIt, starsLabel, 'UNESCO'].filter(Boolean).join(' · '),
          labelNumber: siteNumber,
          variant: site.kind === 'naturale' ? 'unesco-natural' : 'unesco-cultural',
          isHighlighted: activeSite?.id === site.id,
          actionLabel: 'Apri scheda →',
          cityActionLabel: city ? `${city.nameIt} →` : undefined,
          onSelect: () => setSelectedId(site.id),
          onAction: () => onNavigate({ view: 'place', placeId: place.id }),
          onCityAction: city
            ? () => onNavigate({ view: 'city', cityId: city.id })
            : undefined,
        });
      }
    }
    return out;
  }, [activeSite?.id, filtered, unescoSites, placeById, cityById, onNavigate]);

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#1E3A5F]">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lista del Patrimonio Mondiale</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Patrimonio UNESCO · {activeCountry.nameIt} ({unescoSites.length} siti)
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Beni culturali e naturali riconosciuti dall’UNESCO in {activeCountry.nameIt}, incluse le proprietà transnazionali.
          </p>
        </div>

        <div className="inline-flex flex-wrap border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4] shrink-0">
          {[
            { id: 'tutti', label: `Tutti (${unescoSites.length})` },
            {
              id: 'culturale',
              label: `Culturale (${
                unescoSites.filter((s) => s.kind === 'culturale').length
              })`,
            },
            {
              id: 'naturale',
              label: `Naturale (${
                unescoSites.filter((s) => s.kind === 'naturale').length
              })`,
            },
          ].map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setKindFilter(tab.id as 'tutti' | 'culturale' | 'naturale')
              }
              className={`touch-target lg:min-h-[2rem] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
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

      {/* Selettore rapido mobile/tablet tra Elenco e Scheda+Mappa */}
      <div className="lg:hidden flex items-center justify-between gap-2 bg-white border border-[#E2DBD0] rounded-sm p-1.5">
        <button
          type="button"
          onClick={() => setMobileShowDetail(false)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
            !mobileShowDetail
              ? 'bg-[#1E3A5F] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Elenco siti ({filtered.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileShowDetail(true)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer truncate ${
            mobileShowDetail
              ? 'bg-[#1E3A5F] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Scheda &amp; Mappa
        </button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Elenco siti UNESCO */}
        <nav
          aria-label="Siti UNESCO"
          className={`lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1 ${
            mobileShowDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          {filtered.map((site) => {
            const active = site.id === activeSite?.id;
            const siteNumber = unescoSites.findIndex((u) => u.id === site.id) + 1;
            return (
              <div
                key={site.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectSite(site.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectSite(site.id);
                  }
                }}
                className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#1E3A5F]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1E3A5F]">
                  <span className="tabular-nums">
                    {String(siteNumber).padStart(2, '0')} · {site.year} ·{' '}
                    <span className="uppercase">{site.kind}</span>
                  </span>
                  {site.transnational && (
                    <span className="text-[10px] uppercase">Transnazionale</span>
                  )}
                </div>
                <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5 leading-snug flex flex-wrap items-baseline gap-1.5">
                  <span>{site.officialNameIt}</span>
                  <PolishNameInline
                    namePl={site.officialNamePl}
                    nameIt={site.officialNameIt}
                    size="xs"
                  />
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mappa interattiva + scheda del sito UNESCO selezionato */}
        <div
          ref={detailPaneRef}
          className={`lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3.5 pr-0.5 ${
            mobileShowDetail ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileShowDetail(false)}
              className="touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#CED9E5] text-[#1E3A5F] rounded-sm hover:bg-[#F4F7FA] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Torna all’elenco siti UNESCO ({filtered.length})</span>
            </button>
          </div>

          <PolandLocationsMap
            title="Mappa interattiva dei siti UNESCO citati"
            subtitle={`${mapMarkers.length} luoghi collegati ai ${filtered.length} siti UNESCO visualizzati`}
            markers={mapMarkers}
            focusMarkerIds={activeSite?.linkedPlaceIds}
            autoFocusKey={`unesco-${kindFilter}`}
            focusTrigger={focusTrigger}
            accentColor="blue"
            heightClass="h-[15.5rem] sm:h-[18.5rem]"
            legendItems={[
              { color: '#1E3A5F', label: 'Patrimonio culturale UNESCO' },
              { color: '#1F4D36', label: 'Patrimonio naturale UNESCO' },
              {
                color: '#1E3A5F',
                border: '#F2D184',
                label: 'Luoghi del sito selezionato',
              },
            ]}
          />

          {activeSite && (
            <article className="bg-white border border-[#CED9E5] rounded-sm p-5 sm:p-6 space-y-4">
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

                <div className="flex flex-wrap items-center gap-3">
                  {activeSite.linkedPlaceIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setFocusTrigger((t) => t + 1)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                    >
                      <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inquadra sulla mappa</span>
                    </button>
                  )}
                  {activeSite.voivodeshipIds.map((vid) => (
                    <button
                      key={vid}
                      type="button"
                      onClick={() =>
                        onNavigate({ view: 'voivodeship', voivodeshipId: vid })
                      }
                      className="text-xs font-medium text-[#8B1E2B] hover:underline cursor-pointer"
                    >
                      {voivodeshipById[vid]?.nameIt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
                    {activeSite.officialNameIt}
                  </h2>
                  <PolishNameInline
                    namePl={activeSite.officialNamePl}
                    nameIt={activeSite.officialNameIt}
                    size="md"
                  />
                </div>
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
                    const p = placeById[pid];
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
    </div>
  );
}

type NatureTypeFilter =
  | 'all'
  | 'parco-nazionale'
  | 'parco-paesaggistico'
  | 'natura'
  | 'altro';

export function NatureView({
  initialVoivodeshipId,
  initialPlaceId,
  onNavigate,
}: {
  initialVoivodeshipId?: string;
  initialPlaceId?: string;
  onNavigate: (route: ViewRoute) => void;
}) {
  const { activeCountry, places, voivodeships, voivodeshipById, cityById } =
    useGuide();
  const allNaturePlaces = useMemo(
    () => places.filter((p) => p.categories.includes('ambientale')),
    [places]
  );
  const [voivFilter, setVoivFilter] = useState<string>(
    initialVoivodeshipId || 'all'
  );
  const [typeFilter, setTypeFilter] = useState<NatureTypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    initialPlaceId || allNaturePlaces[0]?.id || ''
  );
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [mobileShowDetail, setMobileShowDetail] = useState(
    Boolean(initialPlaceId)
  );
  const detailPaneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVoivFilter(initialVoivodeshipId || 'all');
    setTypeFilter('all');
    setSearchQuery('');
    setSelectedPlaceId(initialPlaceId || allNaturePlaces[0]?.id || '');
    setMobileShowDetail(Boolean(initialPlaceId));
    setFocusTrigger((t) => t + 1);
  }, [activeCountry.id, initialVoivodeshipId, initialPlaceId, allNaturePlaces]);

  const placesByVoiv = useMemo(
    () =>
      voivFilter === 'all'
        ? allNaturePlaces
        : allNaturePlaces.filter((p) => p.voivodeshipId === voivFilter),
    [allNaturePlaces, voivFilter]
  );

  const naturePlaces = useMemo(() => {
    const q = normalizeSearch(searchQuery.trim());
    return placesByVoiv.filter((p) => {
      if (typeFilter === 'parco-nazionale' && p.type !== 'parco-nazionale') {
        return false;
      }
      if (
        typeFilter === 'parco-paesaggistico' &&
        p.type !== 'parco-paesaggistico'
      ) {
        return false;
      }
      if (typeFilter === 'natura' && p.type !== 'natura') {
        return false;
      }
      if (
        typeFilter === 'altro' &&
        (p.type === 'parco-nazionale' ||
          p.type === 'parco-paesaggistico' ||
          p.type === 'natura')
      ) {
        return false;
      }
      if (q) {
        const city = cityById[p.cityId];
        const hay = normalizeSearch(
          `${p.nameIt} ${p.namePl} ${p.zone} ${city?.nameIt || ''} ${
            p.description.presentation
          }`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [placesByVoiv, typeFilter, searchQuery, cityById]);

  const activePlace =
    naturePlaces.find((p) => p.id === selectedPlaceId) ||
    naturePlaces[0] ||
    null;
  const activeVoiv = activePlace
    ? voivodeshipById[activePlace.voivodeshipId]
    : null;
  const activeCity = activePlace ? cityById[activePlace.cityId] : null;

  const handleSelectPlace = (placeId: string, openOnMobile = true) => {
    setSelectedPlaceId(placeId);
    setFocusTrigger((t) => t + 1);
    if (openOnMobile) {
      setMobileShowDetail(true);
    }
    requestAnimationFrame(() => scrollPanelToTop(detailPaneRef.current));
  };

  const mapMarkers = useMemo<PolandMapMarker[]>(() => {
    return naturePlaces.map((p) => {
      const city = cityById[p.cityId];
      const voiv = voivodeshipById[p.voivodeshipId];
      const starsLabel = p.stars === 2 ? '★★' : p.stars === 1 ? '★' : '';
      return {
        id: p.id,
        lat: p.lat,
        lon: p.lon,
        title: p.nameIt,
        subtitle: `${PLACE_TYPE_LABELS[p.type]} · ${voiv?.nameIt || p.zone}`,
        badgeText: [city?.nameIt, starsLabel, p.unesco ? 'UNESCO' : '']
          .filter(Boolean)
          .join(' · '),
        variant: 'unesco-natural',
        isHighlighted: activePlace?.id === p.id,
        actionLabel: 'Scheda completa →',
        cityActionLabel: city ? `${city.nameIt} →` : undefined,
        onSelect: () => {
          setSelectedPlaceId(p.id);
          requestAnimationFrame(() => scrollPanelToTop(detailPaneRef.current));
        },
        onAction: () => onNavigate({ view: 'place', placeId: p.id }),
        onCityAction: city
          ? () => onNavigate({ view: 'city', cityId: city.id })
          : undefined,
      };
    });
  }, [activePlace?.id, naturePlaces, cityById, voivodeshipById, onNavigate]);

  const activeMedia = activePlace
    ? resolveEntityMedia('place', activePlace.id, activePlace)
    : null;

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#D3DFD6] rounded-sm px-4 py-3 space-y-2.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#1F4D36]">
              <Trees className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Parchi nazionali, paesaggistici, riserve, montagne, laghi e coste</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
              Turismo Naturalistico · {activeCountry.nameIt} ({naturePlaces.length})
            </h1>
            <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
              Parchi nazionali, riserve naturali, massicci montani, coste, laghi e giardini storici nella guida {activeCountry.nameIt}.
            </p>
          </div>

          <div className="shrink-0 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial min-w-[11rem]">
              <Search
                className="w-3.5 h-3.5 text-[#5C554E] absolute left-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca parco, lago, monte..."
                aria-label="Cerca area naturale"
                className="touch-target lg:min-h-[2rem] w-full pl-8 pr-2.5 py-1 text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#1C1917] focus:outline-none focus:border-[#1F4D36]"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <label htmlFor="nature-voiv-filter" className="text-xs text-[#5C554E] capitalize">
                {activeCountry.regionUnitSingular}:
              </label>
              <select
                id="nature-voiv-filter"
                value={voivFilter}
                onChange={(e) => setVoivFilter(e.target.value)}
                className="touch-target lg:min-h-[2rem] text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm px-2.5 py-1 text-[#1C1917]"
              >
                <option value="all">
                  Tutti i {activeCountry.regionUnitPlural} ({allNaturePlaces.length})
                </option>
                {voivodeships.map((v) => {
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
          </div>
        </div>

        {/* Filtri tipologia naturalistica */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E6ECE8] text-xs">
          {[
            { id: 'all' as const, label: `Tutte (${placesByVoiv.length})` },
            {
              id: 'parco-nazionale' as const,
              label: `Parchi nazionali (${
                placesByVoiv.filter((p) => p.type === 'parco-nazionale').length
              })`,
            },
            {
              id: 'parco-paesaggistico' as const,
              label: `Parchi paesaggistici (${
                placesByVoiv.filter((p) => p.type === 'parco-paesaggistico').length
              })`,
            },
            {
              id: 'natura' as const,
              label: `Aree e riserve naturali (${
                placesByVoiv.filter((p) => p.type === 'natura').length
              })`,
            },
            {
              id: 'altro' as const,
              label: `Parchi storici e monumenti (${
                placesByVoiv.filter(
                  (p) =>
                    p.type !== 'parco-nazionale' &&
                    p.type !== 'parco-paesaggistico' &&
                    p.type !== 'natura'
                ).length
              })`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`touch-target lg:min-h-[1.875rem] px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                typeFilter === tab.id
                  ? 'bg-[#1F4D36] text-white border-[#1F4D36]'
                  : 'bg-[#FAF8F4] text-[#292524] border-[#D3DFD6] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Selettore rapido mobile/tablet tra Elenco e Descrizione + Mappa */}
      <div className="lg:hidden flex items-center justify-between gap-2 bg-white border border-[#D3DFD6] rounded-sm p-1.5">
        <button
          type="button"
          onClick={() => setMobileShowDetail(false)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
            !mobileShowDetail
              ? 'bg-[#1F4D36] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Elenco aree ({naturePlaces.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileShowDetail(true)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer truncate ${
            mobileShowDetail
              ? 'bg-[#1F4D36] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Descrizione &amp; Mappa
        </button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Lista luoghi naturalistici */}
        <nav
          aria-label="Aree naturali"
          className={`lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1 ${
            mobileShowDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          {naturePlaces.length === 0 ? (
            <div className="bg-white border border-[#D3DFD6] rounded-sm p-5 text-xs sm:text-sm text-[#5C554E] space-y-2">
              <p>Nessun’area naturale corrisponde ai filtri selezionati.</p>
              <button
                type="button"
                onClick={() => {
                  setVoivFilter('all');
                  setTypeFilter('all');
                  setSearchQuery('');
                }}
                className="font-semibold text-[#1F4D36] hover:underline cursor-pointer"
              >
                Ripristina filtri →
              </button>
            </div>
          ) : (
            naturePlaces.map((place) => {
              const voiv = voivodeshipById[place.voivodeshipId];
              const active = place.id === activePlace?.id;
              return (
                <div
                  key={place.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectPlace(place.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPlace(place.id);
                    }
                  }}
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
                    <span className="flex items-center gap-1.5 shrink-0">
                      {place.unesco && (
                        <span className="text-[10px] text-[#1E3A5F]">UNESCO</span>
                      )}
                      {place.stars > 0 && (
                        <span className="text-[#8B1E2B]">
                          {place.stars === 2 ? '★★' : '★'}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="font-editorial font-bold text-sm sm:text-base text-[#1C1917] mt-0.5 leading-snug flex flex-wrap items-baseline gap-1.5">
                    <span>{place.nameIt}</span>
                    <PolishNameInline
                      namePl={place.namePl}
                      nameIt={place.nameIt}
                      size="xs"
                    />
                  </div>
                  <div className="text-[11px] text-[#5C554E] truncate mt-0.5">
                    {cityById[place.cityId]?.nameIt || place.zone}
                  </div>
                </div>
              );
            })
          )}
        </nav>

        {/* Mappa interattiva + descrizione completa dell'area naturale selezionata */}
        <div
          ref={detailPaneRef}
          className={`lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3.5 pr-0.5 ${
            mobileShowDetail ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileShowDetail(false)}
              className="touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D3DFD6] text-[#1F4D36] rounded-sm hover:bg-[#EEF3EF] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Torna all’elenco aree naturali ({naturePlaces.length})</span>
            </button>
          </div>

          <PolandLocationsMap
            title="Mappa interattiva delle aree naturali"
            subtitle={
              activePlace
                ? `${naturePlaces.length} aree visualizzate · Evidenziata: ${activePlace.nameIt}`
                : `${naturePlaces.length} aree naturali visualizzate`
            }
            markers={mapMarkers}
            focusMarkerIds={activePlace ? [activePlace.id] : undefined}
            autoFocusKey={`nature-${voivFilter}-${typeFilter}`}
            focusTrigger={focusTrigger}
            accentColor="forest"
            heightClass="h-[14.5rem] sm:h-[17rem]"
            legendItems={[
              { color: '#1F4D36', label: 'Parco o area naturale in elenco' },
              {
                color: '#1F4D36',
                border: '#F2D184',
                label: 'Area naturale selezionata',
              },
            ]}
          />

          {activePlace ? (
            <article className="bg-white border border-[#D3DFD6] rounded-sm p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2DBD0] pb-3.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1F4D36] uppercase tracking-wider">
                    <span>{PLACE_TYPE_LABELS[activePlace.type]}</span>
                    {activeVoiv && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              view: 'voivodeship',
                              voivodeshipId: activeVoiv.id,
                            })
                          }
                          className="hover:underline cursor-pointer"
                        >
                          {activeVoiv.nameIt}
                        </button>
                      </>
                    )}
                    {activeCity && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'city', cityId: activeCity.id })
                          }
                          className="text-[#8B1E2B] hover:underline cursor-pointer"
                        >
                          {activeCity.nameIt}
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mt-1">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
                      {activePlace.nameIt}
                    </h2>
                    <PolishNameInline
                      namePl={activePlace.namePl}
                      nameIt={activePlace.nameIt}
                      size="md"
                    />
                  </div>
                  <p className="text-xs text-[#5C554E] mt-0.5">
                    {activePlace.zone}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <StarBadge stars={activePlace.stars} />
                  {activePlace.unesco && <UnescoInsignia compact />}
                  <button
                    type="button"
                    onClick={() => setFocusTrigger((t) => t + 1)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4D36] hover:underline cursor-pointer"
                  >
                    <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inquadra</span>
                  </button>
                </div>
              </div>

              {activePlace.verificationNote && (
                <VerificationNotice note={activePlace.verificationNote} />
              )}

              {activePlace.unesco && (
                <div className="bg-[#F4F7FA] border border-[#CED9E5] rounded-sm p-3 text-xs space-y-0.5">
                  <p className="font-semibold text-[#1E3A5F]">
                    Patrimonio Mondiale UNESCO ({activePlace.unesco.year})
                  </p>
                  <p className="text-[#1C1917] font-medium">
                    {activePlace.unesco.officialName}
                  </p>
                  <p className="text-[#433E39]">{activePlace.unesco.criterion}</p>
                </div>
              )}

              {activeMedia && (
                <PhotoGallery
                  mainPhoto={activeMedia.mainPhoto}
                  galleryPhotos={activeMedia.galleryPhotos}
                  instagramUrl={activeMedia.instagramUrl}
                  titleIt={activePlace.nameIt}
                  titlePl={activePlace.namePl}
                  subtitle={`${PLACE_TYPE_LABELS[activePlace.type]} · ${activePlace.zone}`}
                  type={activePlace.type}
                  categories={activePlace.categories}
                  aspectClass="responsive-frame"
                />
              )}

              {/* Descrizione completa su 4 capitoli */}
              <div className="space-y-4 text-sm sm:text-base text-[#292524] leading-relaxed">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                    01. Descrizione generale
                  </h3>
                  <p className="drop-cap">{activePlace.description.presentation}</p>
                </div>

                {activePlace.description.historicalContext && (
                  <div className="pt-3 border-t border-[#EFEAE0]">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                      02. Storia e contesto
                    </h3>
                    <p>{activePlace.description.historicalContext}</p>
                  </div>
                )}

                {activePlace.description.artAndArchitecture && (
                  <div className="pt-3 border-t border-[#EFEAE0]">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                      03. Morfologia, ecosistemi e caratteri
                    </h3>
                    <p>{activePlace.description.artAndArchitecture}</p>
                  </div>
                )}

                {activePlace.description.visitExperience && (
                  <div className="pt-3 border-t border-[#EFEAE0]">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F4D36] mb-1">
                      04. Esperienza di visita
                    </h3>
                    <p className="text-[#433E39]">
                      {activePlace.description.visitExperience}
                    </p>
                  </div>
                )}
              </div>

              {/* Tutti i punti naturalistici salienti */}
              {activePlace.highlights && activePlace.highlights.length > 0 && (
                <div className="bg-[#EEF3EF] border border-[#D3DFD6] rounded-sm p-4 space-y-2.5">
                  <h3 className="font-editorial text-base font-bold text-[#1F4D36]">
                    05. Punti naturalistici salienti ({activePlace.highlights.length})
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#1F3A2B] list-disc pl-5">
                    {activePlace.highlights.map((h, i) => (
                      <li key={i}>
                        <strong>{h.title}:</strong> {h.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Curiosità */}
              {activePlace.curiosities && activePlace.curiosities.length > 0 && (
                <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-2">
                  <h3 className="font-editorial text-base font-bold text-[#1C1917]">
                    Curiosità
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#292524] list-disc pl-5">
                    {activePlace.curiosities.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Accesso e consigli pratici */}
              <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-3 text-xs sm:text-sm">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] border-b border-[#E2DBD0] pb-1.5">
                  06. Accesso e informazioni pratiche
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <Clock
                      className="w-4 h-4 text-[#1F4D36] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Tempo consigliato</p>
                      <p className="text-[#433E39]">
                        {activePlace.practical.recommendedTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="w-4 h-4 text-[#1F4D36] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Posizione e accesso</p>
                      <p className="text-[#433E39]">
                        {activePlace.practical.locationAndAccess}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Train
                      className="w-4 h-4 text-[#1F4D36] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Trasporti pubblici</p>
                      <p className="text-[#433E39]">
                        {activePlace.practical.publicTransport}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Info
                      className="w-4 h-4 text-[#1F4D36] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Orari e biglietti</p>
                      <p className="text-[#433E39]">
                        {activePlace.practical.openingHoursNote} ·{' '}
                        {activePlace.practical.ticketsNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:col-span-2">
                    <Accessibility
                      className="w-4 h-4 text-[#1F4D36] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Accessibilità</p>
                      <p className="text-[#433E39]">
                        {activePlace.practical.accessibility}
                      </p>
                    </div>
                  </div>
                </div>

                {activePlace.practical.tips && (
                  <p className="text-xs sm:text-sm text-[#292524] pt-2 border-t border-[#E2DBD0]">
                    <strong>Suggerimenti di visita:</strong>{' '}
                    {activePlace.practical.tips}
                  </p>
                )}

                {activePlace.practical.limitations && (
                  <div className="flex items-start gap-2 bg-white border border-[#E2DBD0] p-2.5 rounded-sm text-xs text-[#433E39]">
                    <AlertCircle
                      className="w-4 h-4 text-[#8B1E2B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{activePlace.practical.limitations}</span>
                  </div>
                )}

                {activePlace.practical.officialSite && (
                  <a
                    href={activePlace.practical.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4D36] hover:underline"
                  >
                    <span>Sito ufficiale: {activePlace.practical.officialSite}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="pt-3 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <CategoryMetadata categories={activePlace.categories} />
                <div className="flex flex-wrap items-center gap-2">
                  {activeCity && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ view: 'city', cityId: activeCity.id })
                      }
                      className="touch-target lg:min-h-[2rem] px-3 py-1.5 text-xs font-semibold bg-[#FAF8F4] border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] cursor-pointer"
                    >
                      Guida di {activeCity.nameIt} →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'place', placeId: activePlace.id })
                    }
                    className="touch-target lg:min-h-[2rem] px-4 py-1.5 text-xs font-semibold bg-[#1F4D36] text-white rounded-sm hover:bg-[#163827] cursor-pointer"
                  >
                    Apri scheda ambientale completa →
                  </button>
                </div>
              </div>
            </article>
          ) : (
            <div className="bg-white border border-[#D3DFD6] rounded-sm p-6 text-sm text-[#5C554E] space-y-3">
              <p>Nessun’area naturale corrisponde ai filtri selezionati.</p>
              <button
                type="button"
                onClick={() => {
                  setVoivFilter('all');
                  setTypeFilter('all');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#1F4D36] hover:underline cursor-pointer"
              >
                Ripristina tutti i filtri →
              </button>
            </div>
          )}
        </div>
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
  const { activeCountry, culturalEssays, cityById, placeById } = useGuide();
  const [activeId, setActiveId] = useState(
    initialEssayId || culturalEssays[0]?.id || ''
  );
  const [mobileShowDetail, setMobileShowDetail] = useState(
    Boolean(initialEssayId)
  );
  const detailPaneRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveId(initialEssayId || culturalEssays[0]?.id || '');
    setMobileShowDetail(Boolean(initialEssayId));
  }, [activeCountry.id, initialEssayId, culturalEssays]);

  const essay =
    culturalEssays.find((e) => e.id === activeId) || culturalEssays[0];

  const handleSelectEssay = (essayId: string) => {
    setActiveId(essayId);
    setMobileShowDetail(true);
    requestAnimationFrame(() => scrollPanelToTop(detailPaneRef.current));
  };

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Approfondimenti storici e culturali</span>
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
          Comprendere {activeCountry.nameIt}
        </h1>
        <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
          Saggi per leggere le stratificazioni storiche, architettoniche e religiose del Paese, distinguendo fatti documentati e tradizioni.
        </p>
      </header>

      {/* Selettore rapido mobile/tablet tra Elenco saggi e Saggio */}
      <div className="lg:hidden flex items-center justify-between gap-2 bg-white border border-[#E2DBD0] rounded-sm p-1.5">
        <button
          type="button"
          onClick={() => setMobileShowDetail(false)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
            !mobileShowDetail
              ? 'bg-[#8B1E2B] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Temi culturali ({culturalEssays.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileShowDetail(true)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer truncate ${
            mobileShowDetail
              ? 'bg-[#8B1E2B] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          {essay?.topic || 'Saggio'}
        </button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <nav
          aria-label="Temi culturali"
          className={`lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1 ${
            mobileShowDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          {culturalEssays.map((item) => {
            const active = item.id === essay?.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectEssay(item.id)}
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

        {essay && (
          <article
            ref={detailPaneRef}
            className={`lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-5 ${
              mobileShowDetail ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileShowDetail(false)}
                className="touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FAF8F4] border border-[#D8D0C3] text-[#8B1E2B] rounded-sm hover:bg-white cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Torna ai temi culturali ({culturalEssays.length})</span>
              </button>
            </div>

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
                const c = cityById[cid];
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
                const p = placeById[pid];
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
        )}
      </div>
    </div>
  );
}
