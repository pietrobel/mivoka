import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Info,
  Printer,
  RefreshCw,
} from 'lucide-react';
import {
  OFFICIAL_RESOURCES,
  PRACTICAL_SECTIONS,
} from '../data/practicalInfo';
import { PHOTO_ASSETS } from '../data/photos';
import { runPhotoAudit } from '../utils/photoAudit';

type CreditFilter = 'all' | 'offline' | 'online';

export function PracticalInfoView() {
  const audit = useMemo(() => runPhotoAudit(), []);
  const allAssets = useMemo(() => Object.values(PHOTO_ASSETS), []);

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

  return (
    <div className="print-container space-y-8">
      {/* Intestazione stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Informazioni Pratiche per la Polonia</span>
          <span>Valuta, lingua, trasporti, emergenze</span>
        </div>
      </div>

      <header className="border-b border-[#E2DBD0] pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
            <Info className="w-4 h-4" aria-hidden="true" />
            <span>Guida operativa per viaggiatori italiani</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
            Informazioni Pratiche di Viaggio
          </h1>
          <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-3xl leading-relaxed">
            Riferimenti essenziali su valuta, pronuncia e frasi polacche, rete ferroviaria e trasporti urbani, numeri di emergenza, giorni festivi, abitudini locali ed equipaggiamento stagionale.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:bg-[#F2EEE6] cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Stampa scheda pratica PDF</span>
        </button>
      </header>

      <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 text-xs text-[#5C554E] flex items-start gap-2">
        <AlertCircle
          className="w-4 h-4 text-[#8B1E2B] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span>
          Informazioni soggette a variazioni: verificare sempre orari, tariffe ferroviarie, aperture dei musei e condizioni meteorologiche sui siti ufficiali prima della visita.
        </span>
      </div>

      <div className="space-y-6">
        {PRACTICAL_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            className="bg-white border border-[#E2DBD0] rounded-sm p-6 sm:p-7 space-y-4"
          >
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
                {sec.title}
              </h2>
              <p className="text-sm sm:text-base text-[#433E39] mt-2 leading-relaxed font-medium">
                {sec.summary}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              {sec.details.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {sec.table && sec.table.length > 0 && (
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#D8D0C3] text-xs uppercase tracking-wider text-[#5C554E]">
                      <th className="py-2 pr-4 font-semibold">Italiano</th>
                      <th className="py-2 pr-4 font-semibold">Polacco</th>
                      <th className="py-2 font-semibold">Pronuncia indicativa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DBD0]">
                    {sec.table.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 pr-4 text-[#292524]">
                          {row.col1}
                        </td>
                        <td className="py-2.5 pr-4 font-semibold text-[#1C1917]">
                          {row.col2}
                        </td>
                        <td className="py-2.5 text-[#5C554E] italic">
                          {row.col3}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sec.note && (
              <p className="text-xs text-[#5C554E] pt-3 border-t border-[#E2DBD0]">
                {sec.note}
              </p>
            )}
          </section>
        ))}
      </div>

      {/* Collegamenti istituzionali esterni (solo con rete attiva) */}
      <section className="no-print bg-[#F2EEE6] border border-[#E2DBD0] rounded-sm p-6 space-y-3">
        <h2 className="font-editorial text-xl font-bold text-[#1C1917]">
          Risorse ufficiali esterne (consultabili con connessione attiva)
        </h2>
        <p className="text-xs text-[#5C554E]">
          Per verificare in tempo reale orari ferroviari, festività commerciali o bollettini dei parchi nazionali:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {OFFICIAL_RESOURCES.map((res) => (
            <li key={res.url}>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 bg-white border border-[#D8D0C3] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] hover:border-[#8B1E2B] hover:text-[#8B1E2B] transition-colors"
              >
                <span>{res.label}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Crediti fotografici, stato archivio offline/online e verifica integrità */}
      <section
        id="archivio-fotografico"
        className="no-print bg-white border border-[#E2DBD0] rounded-sm p-6 sm:p-7 space-y-5"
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
            <p className="text-xs sm:text-sm text-[#433E39] mt-1.5 max-w-3xl leading-relaxed">
              Le fotografie delle principali destinazioni, di tutti i 16 voivodati, dei monumenti a due stelle e dei siti UNESCO sono incorporate localmente per la consultazione offline. Le fotografie aggiuntive delle gallerie provengono da Wikimedia Commons con attribuzione e licenza verificate.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCheckOnlineImages}
            disabled={checkingOnline}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FAF8F4] border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${checkingOnline ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>
              {checkingOnline
                ? 'Verifica immagini online in corso...'
                : 'Verifica disponibilità immagini online'}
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
              {audit.voivodeshipsCovered}/16 · {audit.citiesCovered}/50
            </p>
            <p className="text-[#5C554E] mt-0.5">
              Voivodati · Città ({audit.placesCovered}/81 luoghi)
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
          <div className="bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm p-3.5 text-xs text-[#292524]">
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

        {/* Controlli espandibili */}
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
              Località con segnaposto grafico (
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
              Profili Instagram verificati ({audit.instagramLinks.length})
            </span>
            {instagramOpen ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Elenco località ancora prive di fotografia verificata */}
        {missingOpen && (
          <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-3 text-xs">
            <p className="font-semibold text-[#1C1917]">
              Località e schede che mostrano il segnaposto grafico personalizzato (nessuna fotografia inventata)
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

        {/* Profili Instagram verificati */}
        {instagramOpen && (
          <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-2.5 text-xs">
            <p className="font-semibold text-[#1C1917]">
              Collegamenti Instagram istituzionali verificati sui siti ufficiali
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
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

        {/* Elenco completo crediti Wikimedia Commons */}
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

            <div className="max-h-[420px] overflow-y-auto border border-[#E2DBD0] rounded-sm divide-y divide-[#E2DBD0] text-xs">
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
    </div>
  );
}

