import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Globe2,
  HardDrive,
  RefreshCw,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { useGuide } from '../state/guideStore';
import { CountryId, ViewRoute } from '../types/guide';
import { formatBytesCompact } from '../utils/guidePackManager';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { PWAUpdateButton } from '../components/PWAUpdateButton';
import { PlaceVisual } from '../components/EditorialBadges';
import { resolveEntityMedia } from '../data/photos';

interface GuideLibraryViewProps {
  onNavigate: (route: ViewRoute) => void;
}

export function GuideLibraryView({ onNavigate }: GuideLibraryViewProps) {
  const {
    activeCountryId,
    activePack,
    installedGuides,
    remoteCatalog,
    busyCountryId,
    progressPercent,
    progressMessage,
    errorMessage,
    updatesAvailable,
    openCountry,
    installCountry,
    updateCountry,
    removeCountry,
    refreshCatalog,
  } = useGuide();

  const [refreshingCatalog, setRefreshingCatalog] = useState(false);
  const [confirmRemoveId, setConfirmRemoveId] = useState<CountryId | null>(null);
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;

  const installedCount = Object.keys(installedGuides).length;
  const totalInstalledBytes = Object.values(installedGuides).reduce(
    (sum, m) => sum + (m.byteSize || 0),
    0
  );

  const handleOpen = async (countryId: CountryId) => {
    const ok = await openCountry(countryId);
    if (ok) {
      onNavigate({ view: 'home' });
    }
  };

  const handleInstall = async (countryId: CountryId) => {
    const ok = await installCountry(countryId);
    if (ok && !activePack) {
      onNavigate({ view: 'home' });
    }
  };

  const handleRefreshCatalog = async () => {
    setRefreshingCatalog(true);
    try {
      await refreshCatalog();
    } finally {
      setRefreshingCatalog(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intestazione editoriale libreria */}
      <section className="bg-white border border-[#E2DBD0] rounded-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-[#E2DBD0]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B1E2B]">
            Mivoka · Atlante Europeo Online &amp; Offline
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1C1917] mt-2 leading-tight">
            Libreria delle Guide Online e Offline
          </h1>
          <p className="text-sm sm:text-base text-[#5C554E] mt-2.5 max-w-3xl leading-relaxed">
            Consulta subito online ogni guida direttamente dal browser oppure salvala sul
            dispositivo per accedere a mappe, regioni, schede monumento, pronuncia nativa e
            itinerari anche senza connessione internet.
          </p>

          <div className="mt-5 pt-4 border-t border-[#ECE6DC] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#292524]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <HardDrive className="w-4 h-4 text-[#8B1E2B]" aria-hidden="true" />
                <span>
                  {COUNTRIES.length} guide disponibili online ({COUNTRIES.map((c) => c.nameIt).join(' · ')}) ·{' '}
                  {installedCount === 0
                    ? 'Nessuna salvata offline sul dispositivo'
                    : `${installedCount} ${
                        installedCount === 1 ? 'salvata offline' : 'salvate offline'
                      } (${formatBytesCompact(totalInstalledBytes)})`}
                </span>
              </span>
              {!isOnline && (
                <span className="inline-flex items-center gap-1.5 text-[#8B1E2B] font-semibold">
                  <WifiOff className="w-4 h-4" aria-hidden="true" />
                  <span>Modalità offline attiva</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRefreshCatalog}
                disabled={refreshingCatalog || !isOnline}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-sm border border-[#D8D0C3] bg-[#FAF8F4] hover:bg-[#EFEAE0] disabled:opacity-50 text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 text-[#8B1E2B] ${refreshingCatalog ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Controlla aggiornamenti catalogo</span>
              </button>
              <PWAUpdateButton variant="action" />
              <PWAInstallButton variant="action" />
            </div>
          </div>
        </div>

        {/* Barra progresso o avviso errore */}
        {busyCountryId && (
          <div className="px-6 py-4 bg-[#FAF8F4] border-b border-[#E2DBD0]">
            <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-[#1C1917] mb-1.5">
              <span>{progressMessage || 'Preparazione pacchetto offline…'}</span>
              <span className="font-mono tabular-nums text-[#8B1E2B]">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-[#E8E2D7] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#8B1E2B] transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(4, progressPercent))}%` }}
              />
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="px-6 py-3.5 bg-[#FFF6F6] border-b border-[#E5B7BC] text-xs sm:text-sm text-[#8B1E2B]">
            <strong>Nota:</strong> {errorMessage}
          </div>
        )}
      </section>

      {/* Griglia pacchetti nazione */}
      <section aria-label="Elenco delle guide nazionali disponibili">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {COUNTRIES.map((country) => {
            const installed = installedGuides[country.id];
            const remote = remoteCatalog?.[country.id];
            const hasUpdate = Boolean(updatesAvailable[country.id]);
            const isBusy = busyCountryId === country.id;
            const isActive = activePack?.countryId === country.id && activeCountryId === country.id;
            const displaySize = installed?.byteSize
              ? formatBytesCompact(installed.byteSize)
              : remote?.byteSize
              ? formatBytesCompact(remote.byteSize)
              : `~${country.estimatedSizeMb.toFixed(1).replace('.', ',')} MB`;

            const countsSummary = remote?.counts
              ? `${remote.counts.regions} ${country.regionUnitPlural} · ${remote.counts.cities} città e località · ${remote.counts.places} luoghi · ${remote.counts.unesco} UNESCO`
              : country.statsSummary;

            const heroCityId = country.featuredCityIds[0];
            const heroPhoto = heroCityId
              ? resolveEntityMedia('city', heroCityId).mainPhoto
              : undefined;

            return (
              <article
                key={country.id}
                className={`bg-white rounded-sm overflow-hidden flex flex-col justify-between transition-colors ${
                  isActive
                    ? 'border-2 border-[#8B1E2B]'
                    : 'border border-[#E2DBD0] hover:border-[#C9BFA9]'
                }`}
              >
                <div>
                  {heroPhoto && (
                    <div className="p-5 pb-0">
                      <PlaceVisual
                        photo={heroPhoto}
                        titleIt={country.nameIt}
                        titlePl={country.nativeName}
                        subtitle={`${country.nativeName} · ${country.capital}`}
                        aspectClass="aspect-[16/9]"
                        showCaption={false}
                      />
                    </div>
                  )}
                  <div className="p-6 pt-5">
                  {/* Riga metadati superiore in testo piatto con punti separatori */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C554E] pb-3 border-b border-[#EFEAE0]">
                    <span className="font-semibold uppercase tracking-wider text-[#8B1E2B]">
                      {country.nativeName} · Capitale {country.capital}
                    </span>
                    <span className="font-medium">
                      {installed
                        ? hasUpdate
                          ? 'Online e offline · Aggiornamento disponibile'
                          : isActive
                          ? 'Attiva · Pronta online e offline'
                          : 'Pronta online e offline'
                        : 'Disponibile subito online (e offline)'}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
                        {country.nameIt}
                      </h2>
                      <span className="text-xs font-mono text-[#5C554E] shrink-0">
                        v{installed?.version || remote?.version || country.version} · {displaySize}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#8B1E2B] mt-0.5">{country.subtitle}</p>
                    <p className="text-sm text-[#292524] mt-3 leading-relaxed">
                      {country.tagline}
                    </p>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-[#FAF8F4] border border-[#EAE3D7] rounded-sm p-3.5 text-[#292524]">
                    <div>
                      <dt className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                        Contenuti inclusi
                      </dt>
                      <dd className="mt-0.5 font-medium">{countsSummary}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5C554E] uppercase tracking-wider text-[10px] font-semibold">
                        Lingua audio &amp; Valuta
                      </dt>
                      <dd className="mt-0.5 font-medium">
                        Pronuncia {country.speechLabel} · {country.currency}
                      </dd>
                    </div>
                  </dl>
                  </div>
                </div>

                {/* Azioni */}
                <div className="px-6 py-4 bg-[#FAF8F4] border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {installed ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpen(country.id)}
                          disabled={isBusy}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm bg-[#8B1E2B] hover:bg-[#701622] text-white disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>{isActive ? `Apri guida ${country.nameIt}` : `Passa a ${country.nameIt}`}</span>
                        </button>

                        {hasUpdate && (
                          <button
                            type="button"
                            onClick={() => updateCountry(country.id)}
                            disabled={isBusy || !isOnline}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-sm border border-[#8B1E2B] bg-white hover:bg-[#FAF0F1] text-[#8B1E2B] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <RefreshCw className="w-4 h-4" aria-hidden="true" />
                            <span>Aggiorna pacchetto</span>
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpen(country.id)}
                          disabled={Boolean(busyCountryId) || !isOnline}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm bg-[#8B1E2B] hover:bg-[#701622] text-white disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {isBusy
                              ? 'Apertura in corso…'
                              : `Apri guida ${country.nameIt}`}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleInstall(country.id)}
                          disabled={Boolean(busyCountryId) || !isOnline}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border border-[#D8D0C3] bg-white hover:bg-[#EFEAE0] text-[#1C1917] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                          title={`Salva ${country.nameIt} offline (${displaySize}) restando nella libreria`}
                        >
                          <Download className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                          <span>Salva offline ({displaySize})</span>
                        </button>
                      </>
                    )}

                    <a
                      href={country.printableUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border border-[#D8D0C3] bg-white hover:bg-[#EFEAE0] text-[#1C1917] whitespace-nowrap shrink-0"
                      title={`Apri online la versione HTML stampabile A4 della ${country.nameIt}`}
                    >
                      <FileText className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
                      <span>Apri A4 online</span>
                    </a>
                    <a
                      href={country.printableUrl}
                      download={country.printableDownloadName}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border border-[#D8D0C3] bg-white hover:bg-[#EFEAE0] text-[#1C1917] whitespace-nowrap shrink-0"
                      title={`Scarica il file HTML portatile della ${country.nameIt}`}
                    >
                      <Download className="w-3.5 h-3.5 text-[#2F5D50]" aria-hidden="true" />
                      <span>Scarica .html</span>
                    </a>
                  </div>

                  {installed && (
                    <div className="flex items-center gap-2">
                      {confirmRemoveId === country.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={async () => {
                              await removeCountry(country.id);
                              setConfirmRemoveId(null);
                            }}
                            disabled={isBusy}
                            className="px-2.5 py-1.5 text-xs font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#701622] whitespace-nowrap cursor-pointer"
                          >
                            Conferma rimozione
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveId(null)}
                            className="px-2.5 py-1.5 text-xs font-medium rounded-sm border border-[#D8D0C3] bg-white text-[#1C1917] hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
                          >
                            Annulla
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveId(country.id)}
                          disabled={isBusy}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-sm text-[#5C554E] hover:text-[#8B1E2B] hover:bg-[#EFEAE0] disabled:opacity-50 whitespace-nowrap cursor-pointer"
                          title="Rimuovi i dati offline dal dispositivo per liberare spazio"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Rimuovi offline</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Come funziona l'app unica */}
      <section className="bg-white border border-[#E2DBD0] rounded-sm p-6">
        <div className="flex items-start gap-3">
          <Globe2 className="w-5 h-5 text-[#8B1E2B] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5 text-xs sm:text-sm text-[#292524] leading-relaxed">
            <h3 className="font-editorial text-lg font-semibold text-[#1C1917]">
              App unica su Android, tablet, Windows e desktop
            </h3>
            <p className="text-[#5C554E]">
              Una volta installata Mivoka sul dispositivo, ogni guida scaricata viene salvata in
              locale (IndexedDB e Cache offline) insieme ai tuoi preferiti e all’itinerario del
              viaggio per quel Paese. Quando sono disponibili nuovi monumenti o revisioni editoriali,
              ti basterà premere <strong>Aggiorna pacchetto</strong> dalla libreria.
            </p>
            {installedCount > 0 && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] pt-1">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  I tuoi appunti e preferiti restano conservati sul dispositivo separatamente per
                  ciascuna nazione.
                </span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
