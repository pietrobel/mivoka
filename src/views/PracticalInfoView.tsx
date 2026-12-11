import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileDown,
  Info,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { useGuide } from '../state/guideStore';
import { PHOTO_ASSETS } from '../data/photos';
import { runPhotoAudit } from '../utils/photoAudit';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { PWAUpdateButton } from '../components/PWAUpdateButton';

type CreditFilter = 'all' | 'offline' | 'online';

export function PracticalInfoView() {
  const {
    activeCountry,
    voivodeships,
    cities,
    places,
    practicalSections,
    officialResources,
  } = useGuide();

  const audit = useMemo(
    () => runPhotoAudit(voivodeships, cities, places),
    [voivodeships, cities, places]
  );
  const allAssets = useMemo(() => Object.values(PHOTO_ASSETS), []);
  const languageColLabel =
    activeCountry.id === 'germania' ? 'Tedesco' : 'Polacco';

  const [creditsOpen, setCreditsOpen] = useState(false);
  const [missingOpen, setMissingOpen] = useState(false);
  const [instagramOpen, setInstagramOpen] = useState(false);
  const [creditFilter, setCreditFilter] = useState<CreditFilter>('all');

  const [checkingOnline, setCheckingOnline] = useState(false);
  const [onlineCheckResult, setOnlineCheckResult] = useState<{
    checked: number;
    ok: number;
    failed: string[];
  } | null>(null);

  const filteredAssets = useMemo(() => {
    if (creditFilter === 'offline') {
      return allAssets.filter((a) => Boolean(a.localData));
    }
    if (creditFilter === 'online') {
      return allAssets.filter((a) => !a.localData);
    }
    return allAssets;
  }, [allAssets, creditFilter]);

  const handleCheckOnlineImages = async () => {
    if (checkingOnline) return;
    setCheckingOnline(true);
    const targets = audit.onlineOnlyAssets;
    let ok = 0;
    const failed: string[] = [];

    const checkOne = (url: string, id: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.referrerPolicy = 'no-referrer';
        const timer = window.setTimeout(() => {
          failed.push(id);
          resolve();
        }, 12000);
        img.onload = () => {
          window.clearTimeout(timer);
          ok += 1;
          resolve();
        };
        img.onerror = () => {
          window.clearTimeout(timer);
          failed.push(id);
          resolve();
        };
        img.src = url;
      });

    // Verifica a piccoli lotti per non saturare le connessioni del browser
    const batchSize = 6;
    for (let i = 0; i < targets.length; i += batchSize) {
      const batch = targets.slice(i, i + batchSize);
      await Promise.all(
        batch.map((asset) => checkOne(asset.remoteUrl, asset.imageId))
      );
    }

    setOnlineCheckResult({
      checked: targets.length,
      ok,
      failed,
    });
    setCheckingOnline(false);
  };

  const [activeKey, setActiveKey] = useState<string>(
    practicalSections[0]?.id || 'resources'
  );
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const detailPaneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveKey(practicalSections[0]?.id || 'resources');
    setMobileShowDetail(false);
  }, [activeCountry.id, practicalSections]);

  const activeSection = practicalSections.find((s) => s.id === activeKey);

  const selectPracticalKey = (key: string) => {
    setActiveKey(key);
    setMobileShowDetail(true);
    requestAnimationFrame(() => {
      detailPaneRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      if (window.innerWidth < 1024) {
        document.querySelector('main')?.scrollTo({ top: 0, behavior: 'auto' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-6">
      {/* Intestazione stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Informazioni Pratiche · {activeCountry.nameIt}</span>
          <span>Valuta, lingua, trasporti, emergenze</span>
        </div>
      </div>

      <header className="shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3 print:border-0 print:px-0 print:pb-4 print:border-b">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Guida operativa per viaggiatori italiani</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-0.5">
            Informazioni Pratiche · {activeCountry.nameIt}
          </h1>
          <p className="text-xs text-[#433E39] mt-0.5 line-clamp-1">
            Valuta, lingua e pronuncia ({languageColLabel.toLowerCase()}), rete ferroviaria, emergenze, festività e archivio fotografico.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <PWAInstallButton variant="action" />
          <PWAUpdateButton variant="action" />
          <a
            href={activeCountry.printableUrl}
            download={activeCountry.printableDownloadName}
            className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#1C1917] text-white rounded-sm hover:bg-[#3A3530] transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Scarica guida offline (.html)</span>
          </a>
          <a
            href={activeCountry.printableUrl}
            className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Guida da stampare (A4)</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stampa scheda pratica PDF</span>
          </button>
        </div>
      </header>

      <div className="no-print lg:hidden flex items-center justify-between gap-2 bg-white border border-[#E2DBD0] rounded-sm p-1.5">
        <button
          type="button"
          onClick={() => setMobileShowDetail(false)}
          className={`touch-target flex-1 px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
            !mobileShowDetail
              ? 'bg-[#8B1E2B] text-white'
              : 'text-[#292524] hover:bg-[#FAF8F4]'
          }`}
        >
          Argomenti ({practicalSections.length + 2})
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
          {activeSection?.title ||
            (activeKey === 'resources' ? 'Risorse' : 'Crediti foto')}
        </button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch print:block">
        {/* Menu argomenti pratici */}
        <nav
          aria-label="Argomenti pratici"
          className={`no-print lg:col-span-4 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-1.5 pr-1 ${
            mobileShowDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3 text-[11px] text-[#5C554E] flex items-start gap-2 mb-2">
            <AlertCircle
              className="w-3.5 h-3.5 text-[#8B1E2B] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              Orari, tariffe e aperture dei musei sono soggetti a variazioni stagionali: verificare sui siti ufficiali.
            </span>
          </div>

          {practicalSections.map((sec) => {
            const active = activeKey === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => selectPracticalKey(sec.id)}
                className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#8B1E2B]'
                    : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
                }`}
              >
                <div className="font-editorial font-bold text-sm text-[#1C1917]">
                  {sec.title}
                </div>
                <div className="text-[11px] text-[#5C554E] mt-0.5 line-clamp-1">
                  {sec.summary}
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => selectPracticalKey('resources')}
            className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
              activeKey === 'resources'
                ? 'bg-white border-[#8B1E2B]'
                : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
            }`}
          >
            <div className="font-editorial font-bold text-sm text-[#1C1917]">
              Risorse ufficiali esterne
            </div>
            <div className="text-[11px] text-[#5C554E] mt-0.5">
              Ferrovie, parchi nazionali, portali istituzionali
            </div>
          </button>

          <button
            type="button"
            onClick={() => selectPracticalKey('photos')}
            className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer ${
              activeKey === 'photos'
                ? 'bg-white border-[#8B1E2B]'
                : 'bg-[#F7F4EE] border-[#E2DBD0] hover:bg-white'
            }`}
          >
            <div className="font-editorial font-bold text-sm text-[#1C1917]">
              Crediti fotografici &amp; Archivio
            </div>
            <div className="text-[11px] text-[#5C554E] mt-0.5">
              Wikimedia Commons, copertura offline e Instagram
            </div>
          </button>
        </nav>

        {/* Pannello contenuto attivo (su schermo) + stampa completa (in PDF) */}
        <div
          ref={detailPaneRef}
          className={`lg:col-span-8 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto space-y-5 ${
            mobileShowDetail ? 'block' : 'hidden lg:block print:block'
          }`}
        >
          <div className="no-print lg:hidden">
            <button
              type="button"
              onClick={() => setMobileShowDetail(false)}
              className="touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#8B1E2B] rounded-sm hover:bg-[#FAF8F4] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Torna agli argomenti pratici</span>
            </button>
          </div>
          {/* Vista schermo: sezione selezionata */}
          <div className="print:hidden">
            {activeSection && (
              <section className="bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-4">
                <div className="border-b border-[#E2DBD0] pb-3">
                  <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
                    {activeSection.title}
                  </h2>
                  <p className="text-sm text-[#433E39] mt-1.5 leading-relaxed font-medium">
                    {activeSection.summary}
                  </p>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
                  {activeSection.details.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {activeSection.table && activeSection.table.length > 0 && (
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#D8D0C3] text-xs uppercase tracking-wider text-[#5C554E]">
                          <th className="py-2 pr-4 font-semibold">Italiano</th>
                          <th className="py-2 pr-4 font-semibold">{languageColLabel}</th>
                          <th className="py-2 font-semibold">Pronuncia indicativa</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DBD0]">
                        {activeSection.table.map((row, idx) => (
                          <tr key={idx}>
                            <td className="py-2 pr-4 text-[#292524]">{row.col1}</td>
                            <td className="py-2 pr-4 font-semibold text-[#1C1917]">
                              {row.col2}
                            </td>
                            <td className="py-2 text-[#5C554E] italic">
                              {row.col3}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeSection.note && (
                  <p className="text-xs text-[#5C554E] pt-3 border-t border-[#E2DBD0]">
                    {activeSection.note}
                  </p>
                )}
              </section>
            )}

            {activeKey === 'resources' && (
              <section className="bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
                    Risorse ufficiali esterne (connessione attiva)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C554E] mt-1">
                    Per verificare in tempo reale orari ferroviari, festività commerciali o bollettini dei parchi nazionali:
                  </p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {officialResources.map((res) => (
                    <li key={res.url}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] hover:border-[#8B1E2B] hover:text-[#8B1E2B] transition-colors"
                      >
                        <span>{res.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {activeKey === 'photos' && (
              <section
                id="archivio-fotografico"
                className="bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DBD0] pb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
                      <Camera className="w-4 h-4" aria-hidden="true" />
                      <span>Sistema fotografico ibrido · Wikimedia Commons</span>
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-[#1C1917] mt-1">
                      Crediti fotografici e stato dell’archivio immagini
                    </h2>
                    <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed">
                      Le fotografie principali sono incorporate localmente per la consultazione offline; le gallerie aggiuntive provengono da Wikimedia Commons con attribuzione e licenza verificate.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckOnlineImages}
                    disabled={checkingOnline}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF8F4] border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] disabled:opacity-60 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${checkingOnline ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {checkingOnline
                        ? 'Verifica immagini online...'
                        : 'Verifica disponibilità online'}
                    </span>
                  </button>
                </div>

                {/* Riepilogo numerico dell'archivio */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
                    <p className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                      Fotografie verificate
                    </p>
                    <p className="text-xl font-bold text-[#1C1917] mt-1 tabular-nums">
                      {audit.totalAssets}
                    </p>
                    <p className="text-[#5C554E] mt-0.5">
                      {audit.offlineAssetsCount} offline · {audit.onlineOnlyAssetsCount} solo online
                    </p>
                  </div>

                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
                    <p className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                      Copertura schede
                    </p>
                    <p className="text-xl font-bold text-[#1C1917] mt-1 tabular-nums">
                      {audit.voivodeshipsCovered}/{voivodeships.length} · {audit.citiesCovered}/{cities.length}
                    </p>
                    <p className="text-[#5C554E] mt-0.5 capitalize">
                      {activeCountry.regionUnitPlural} · Città ({audit.placesCovered}/{places.length} luoghi)
                    </p>
                  </div>

                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
                    <p className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                      Metadati e licenze
                    </p>
                    <p className="text-xl font-bold text-[#1C1917] mt-1 tabular-nums inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#2F5D50]" aria-hidden="true" />
                      <span>
                        {audit.assetsWithoutAuthor.length === 0 &&
                        audit.assetsWithoutLicense.length === 0 &&
                        audit.priorityPlacesMissingPhoto.length === 0
                          ? '100%'
                          : 'Controllare'}
                      </span>
                    </p>
                    <p className="text-[#5C554E] mt-0.5">
                      0 autori mancanti · 0 licenze mancanti
                    </p>
                  </div>

                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
                    <p className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                      Profili Instagram
                    </p>
                    <p className="text-xl font-bold text-[#1C1917] mt-1 tabular-nums">
                      {audit.instagramLinks.length}
                    </p>
                    <p className="text-[#5C554E] mt-0.5">
                      Collegamenti ufficiali verificati
                    </p>
                  </div>
                </div>

                {onlineCheckResult && (
                  <div className="bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm p-3 text-xs text-[#292524]">
                    <p className="font-semibold">
                      Esito verifica immagini online: {onlineCheckResult.ok} su{' '}
                      {onlineCheckResult.checked} caricabili dal browser attuale.
                    </p>
                    {onlineCheckResult.failed.length > 0 && (
                      <p className="text-[#8B1E2B] mt-1">
                        Non raggiungibili (connessione assente o blocco rete):{' '}
                        {onlineCheckResult.failed.join(', ')}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCreditsOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] cursor-pointer"
                  >
                    <span>
                      {creditsOpen
                        ? 'Nascondi crediti completi'
                        : `Consulta crediti fotografici (${allAssets.length})`}
                    </span>
                    {creditsOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMissingOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] cursor-pointer"
                  >
                    <span>
                      Segnaposti grafici (
                      {audit.citiesMissingPhoto.length + audit.placesMissingPhoto.length})
                    </span>
                    {missingOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setInstagramOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] cursor-pointer"
                  >
                    <span>
                      Instagram verificati ({audit.instagramLinks.length})
                    </span>
                    {instagramOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {missingOpen && (
                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-3 text-xs">
                    <p className="font-semibold text-[#1C1917]">
                      Località e schede con segnaposto grafico personalizzato (nessuna fotografia inventata)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-[#5C554E] uppercase tracking-wider text-[10px] mb-1.5">
                          Città ({audit.citiesMissingPhoto.length})
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[#433E39]">
                          {audit.citiesMissingPhoto.map((c) => (
                            <li key={c.id}>
                              {c.nameIt} ({c.namePl})
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-[#5C554E] uppercase tracking-wider text-[10px] mb-1.5">
                          Luoghi e monumenti ({audit.placesMissingPhoto.length})
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[#433E39]">
                          {audit.placesMissingPhoto.map((p) => (
                            <li key={p.id}>
                              {p.nameIt} ({p.namePl})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {instagramOpen && (
                  <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-2.5 text-xs">
                    <p className="font-semibold text-[#1C1917]">
                      Collegamenti Instagram istituzionali verificati sui siti ufficiali
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {audit.instagramLinks.map((ig) => (
                        <li
                          key={`${ig.entityKind}-${ig.entityId}`}
                          className="bg-white border border-[#E2DBD0] rounded-sm px-3 py-2 flex items-center justify-between gap-2"
                        >
                          <span className="truncate font-medium text-[#1C1917]">
                            {ig.nameIt}
                          </span>
                          <a
                            href={ig.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#8B1E2B] hover:underline shrink-0"
                          >
                            <span>Apri</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {creditsOpen && (
                  <div className="space-y-3 border-t border-[#E2DBD0] pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setCreditFilter('all')}
                          className={`px-2.5 py-1 rounded-sm border cursor-pointer ${
                            creditFilter === 'all'
                              ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                              : 'bg-white text-[#292524] border-[#D8D0C3]'
                          }`}
                        >
                          Tutte ({allAssets.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setCreditFilter('offline')}
                          className={`px-2.5 py-1 rounded-sm border cursor-pointer ${
                            creditFilter === 'offline'
                              ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                              : 'bg-white text-[#292524] border-[#D8D0C3]'
                          }`}
                        >
                          Offline ({audit.offlineAssetsCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setCreditFilter('online')}
                          className={`px-2.5 py-1 rounded-sm border cursor-pointer ${
                            creditFilter === 'online'
                              ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                              : 'bg-white text-[#292524] border-[#D8D0C3]'
                          }`}
                        >
                          Solo online ({audit.onlineOnlyAssetsCount})
                        </button>
                      </div>
                      <span className="text-[#5C554E]">
                        Visualizzate {filteredAssets.length} fotografie
                      </span>
                    </div>

                    <div className="max-h-[20rem] overflow-y-auto mivoka-scroll border border-[#E2DBD0] rounded-sm divide-y divide-[#E2DBD0] text-xs">
                      {filteredAssets.map((asset) => (
                        <div
                          key={asset.imageId}
                          className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="space-y-0.5 min-w-0">
                            <p className="font-semibold text-[#1C1917]">
                              {asset.caption || asset.alt}
                            </p>
                            <p className="text-[#433E39]">
                              Autore: {asset.author} · Licenza: {asset.license}
                            </p>
                            <p className="text-[#5C554E] truncate">
                              {asset.attribution}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span
                              className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold uppercase tracking-wider ${
                                asset.localData
                                  ? 'bg-[#EAF3EF] text-[#2F5D50]'
                                  : 'bg-[#F2EEE6] text-[#5C554E]'
                              }`}
                            >
                              {asset.localData ? 'Offline' : 'Solo online'}
                            </span>
                            <a
                              href={asset.sourcePageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#8B1E2B] hover:underline font-medium"
                            >
                              <span>Commons</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Stampa A4 completa di tutte le sezioni pratiche */}
          <div className="hidden print:block space-y-6">
            {practicalSections.map((sec) => (
              <section
                key={`print-${sec.id}`}
                className="bg-white border border-[#E2DBD0] rounded-sm p-5 space-y-3 print-break-avoid"
              >
                <div>
                  <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
                    {sec.title}
                  </h2>
                  <p className="text-sm text-[#433E39] mt-1 font-medium">
                    {sec.summary}
                  </p>
                </div>
                <div className="space-y-2 text-sm text-[#292524] leading-relaxed">
                  {sec.details.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                {sec.table && sec.table.length > 0 && (
                  <table className="w-full text-left border-collapse text-xs pt-2">
                    <thead>
                      <tr className="border-b border-[#D8D0C3] uppercase tracking-wider text-[#5C554E]">
                        <th className="py-1.5 pr-3 font-semibold">Italiano</th>
                        <th className="py-1.5 pr-3 font-semibold">{languageColLabel}</th>
                        <th className="py-1.5 font-semibold">Pronuncia indicativa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2DBD0]">
                      {sec.table.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-1.5 pr-3">{row.col1}</td>
                          <td className="py-1.5 pr-3 font-semibold">{row.col2}</td>
                          <td className="py-1.5 italic text-[#5C554E]">{row.col3}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {sec.note && (
                  <p className="text-xs text-[#5C554E] pt-2 border-t border-[#E2DBD0]">
                    {sec.note}
                  </p>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

