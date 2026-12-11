import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  Globe,
  Laptop,
  Printer,
  Share,
  Smartphone,
  Tablet,
  WifiOff,
  X,
} from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { DetectedPlatform, usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useOptionalGuide } from '../state/guideStore';
import { usePWAUpdate } from '../utils/pwaUpdater';
import { PWAUpdateButton } from './PWAUpdateButton';

type GuideTab = 'android' | 'windows' | 'ios' | 'other';

function defaultTabForPlatform(
  platform: DetectedPlatform,
  isFirefox: boolean
): GuideTab {
  if (platform === 'android') return 'android';
  if (platform === 'windows') return isFirefox ? 'other' : 'windows';
  if (platform === 'ios') return 'ios';
  return 'other';
}

interface PWAInstallButtonProps {
  variant?: 'header' | 'mobile-menu' | 'action' | 'sidebar';
  hideWhenInstalled?: boolean;
  onActionTaken?: () => void;
}

export function PWAInstallButton({
  variant = 'header',
  hideWhenInstalled = false,
  onActionTaken,
}: PWAInstallButtonProps) {
  const {
    isInstallable,
    isInstalled,
    isInIframe,
    supportsShareApi,
    offlineReady,
    isTablet,
    isSamsungBrowser,
    isEdge,
    isFirefox,
    platform,
    install,
  } = usePWAInstall();

  const guide = useOptionalGuide();
  const activeCountry = guide?.activeCountry || COUNTRIES[0];
  const { printableCached, lastCheckedAt } = usePWAUpdate();

  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<GuideTab>(() =>
    defaultTabForPlatform(platform, isFirefox)
  );
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const [sharingFile, setSharingFile] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setActiveTab(defaultTabForPlatform(platform, isFirefox));
  }, [platform, isFirefox]);

  useEffect(() => {
    if (!modalOpen) {
      setDownloadFeedback(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  // Nasconde il controllo primario di installazione quando l'app gira già in modalità standalone
  if (
    isInstalled &&
    (hideWhenInstalled || variant === 'header' || variant === 'mobile-menu')
  ) {
    return null;
  }

  const handlePrimaryClick = async () => {
    onActionTaken?.();
    if (isInstallable && variant !== 'action') {
      const accepted = await install();
      if (!accepted) {
        setModalOpen(true);
      }
      return;
    }
    setModalOpen(true);
  };

  const handleSharePortableHtml = async () => {
    if (sharingFile) return;
    setSharingFile(true);
    setDownloadFeedback(null);
    try {
      const res = await fetch(activeCountry.printableUrl);
      if (!res.ok) throw new Error('fetch-failed');
      const blob = await res.blob();
      const file = new File([blob], activeCountry.printableDownloadName, {
        type: 'text/html',
      });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: `Mivoka — Guida ${activeCountry.nameIt} Offline`,
          text: `Guida turistica della ${activeCountry.nameIt} consultabile offline.`,
          files: [file],
        });
        setDownloadFeedback(
          'File condiviso / pronto per il salvataggio nella memoria del dispositivo.'
        );
      } else {
        setDownloadFeedback(
          'Condivisione diretta non supportata da questo browser: usa "Scarica Guida (.html)".'
        );
      }
    } catch (err) {
      const aborted =
        err instanceof Error && err.name === 'AbortError';
      if (!aborted) {
        setDownloadFeedback(
          'Impossibile salvare tramite Condividi in questo browser: usa il pulsante "Scarica Guida (.html)".'
        );
      }
    } finally {
      setSharingFile(false);
    }
  };

  const label = isInstallable
    ? 'Installa App'
    : variant === 'action'
      ? 'App / Scarica Offline'
      : 'Installa / App';

  const renderTrigger = () => {
    if (variant === 'mobile-menu') {
      return (
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="touch-target w-full text-left px-[0.75rem] py-[0.625rem] text-[0.875rem] font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#6D1520] transition-colors flex items-center justify-between cursor-pointer"
        >
          <span className="inline-flex items-center gap-[0.5rem]">
            <Download className="w-[1rem] h-[1rem]" aria-hidden="true" />
            <span>
              {isInstallable
                ? 'Installa App su telefono / tablet'
                : 'Installa App o scarica guida offline'}
            </span>
          </span>
        </button>
      );
    }

    if (variant === 'sidebar') {
      return (
        <button
          type="button"
          onClick={() => {
            onActionTaken?.();
            setModalOpen(true);
          }}
          className="w-full flex items-center gap-2 px-2 py-1.5 rounded-sm transition-colors text-[11px] xl:text-xs text-[#292524] font-semibold hover:bg-[#F2EEE6] hover:text-[#8B1E2B] cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0 text-[#8B1E2B]" aria-hidden="true" />
          <span>Installa / App Offline</span>
        </button>
      );
    }

    if (variant === 'action') {
      return (
        <button
          type="button"
          onClick={() => {
            onActionTaken?.();
            setModalOpen(true);
          }}
          className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#2F5D50] text-white rounded-sm hover:bg-[#23483E] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </button>
      );
    }

    // Default: 'header' — visibile con etichetta chiara anche su smartphone
    return (
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="touch-target lg:min-h-[2.25rem] inline-flex items-center justify-center px-[0.5rem] sm:px-[0.625rem] text-[0.75rem] font-semibold rounded-sm border border-[#8B1E2B]/35 bg-[#FAF4EC] text-[#8B1E2B] hover:bg-[#8B1E2B] hover:text-white transition-colors cursor-pointer shrink-0"
        aria-label={
          isInstallable
            ? 'Installa Mivoka come app sul cellulare, tablet o PC'
            : 'Installa su cellulare / tablet o scarica Mivoka offline'
        }
        title={
          isInstallable
            ? 'Installa Mivoka come app offline'
            : 'Installa su cellulare / tablet / PC o scarica offline'
        }
      >
        <Download className="w-[0.95rem] h-[0.95rem] shrink-0" aria-hidden="true" />
        <span className="ml-[0.3125rem] whitespace-nowrap md:hidden">
          {isInstallable ? 'Installa' : 'App'}
        </span>
        <span className="hidden md:inline ml-[0.375rem] whitespace-nowrap">
          {isInstallable ? 'Installa App' : 'Installa / Scarica'}
        </span>
      </button>
    );
  };

  // Priorità esplicita: 1. Android -> 2. Windows -> 3. iPhone/iPad -> 4. Altri OS
  const tabs: {
    id: GuideTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'android',
      label: isTablet && platform === 'android' ? 'Android Tablet' : 'Android',
      icon: platform === 'android' && !isTablet ? Smartphone : Tablet,
    },
    { id: 'windows', label: 'Windows', icon: Laptop },
    { id: 'ios', label: 'iPhone / iPad', icon: Smartphone },
    { id: 'other', label: 'Mac / Linux / Altri', icon: Globe },
  ];

  const lastCheckLabel = lastCheckedAt
    ? new Date(lastCheckedAt).toLocaleTimeString('it-IT', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const directAppUrl =
    typeof window !== 'undefined' ? window.location.href : '/';

  const modalContent = modalOpen
    ? createPortal(
        <div
          className="no-print fixed inset-0 z-[100] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 safe-area-bottom"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mivoka-install-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto mivoka-scroll bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm shadow-2xl text-[#1C1917]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del modal */}
            <div className="sticky top-0 z-10 bg-[#FAF8F4] border-b border-[#E2DBD0] px-4 sm:px-6 py-3.5 flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
                  Mivoka · App Offline per Cellulare, Tablet &amp; Desktop
                </p>
                <h2
                  id="mivoka-install-title"
                  className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] mt-0.5"
                >
                  Scarica e installa l’applicazione offline
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="touch-target inline-flex items-center justify-center rounded-sm border border-[#D8D0C3] bg-white px-2 text-[#433E39] hover:text-[#1C1917] hover:bg-[#F2EEE6] cursor-pointer shrink-0"
                aria-label="Chiudi finestra installazione"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              {/* Avviso fondamentale su cellulare/tablet se l'app è aperta dentro un riquadro/anteprima (iframe) */}
              {isInIframe && !isInstalled && (
                <div className="bg-[#FFF6E5] border border-[#D6B15C] rounded-sm p-4 space-y-2.5 text-xs sm:text-sm text-[#422D04]">
                  <p className="font-semibold text-[#1C1917]">
                    Stai aprendo Mivoka dentro una finestra integrata (anteprima): su Android Chrome il tasto “Installa app” è disattivato finché non la apri in una scheda normale del browser.
                  </p>
                  <p className="text-xs leading-relaxed">
                    Tocca <strong>Apri Mivoka in Chrome</strong> qui sotto (oppure copia il link e incollalo in Chrome su Android). Da lì potrai installare l’app vera e propria per usarla sia online che offline.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={directAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="touch-target inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#6D1520] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Apri Mivoka in Chrome →</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText(directAppUrl).then(() => {
                            setLinkCopied(true);
                            window.setTimeout(() => setLinkCopied(false), 2500);
                          }).catch(() => {});
                        }
                      }}
                      className="touch-target inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm bg-white border border-[#D6B15C] text-[#1C1917] hover:bg-[#FAF4EC] transition-colors cursor-pointer"
                    >
                      {linkCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#2F5D50]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{linkCopied ? 'Link copiato!' : 'Copia link app'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Stato installazione / Azione diretta */}
              {isInstalled ? (
                <div className="bg-[#EAF3EF] border border-[#2F5D50]/30 rounded-sm p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#1C3D34]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2F5D50]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Mivoka è già installata come app autonoma su questo dispositivo.
                      </p>
                      <p className="text-xs mt-0.5 opacity-90">
                        Puoi consultarla anche senza internet e usare il tasto <strong>Aggiorna</strong> quando sei online per ricevere eventuali novità.
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <PWAUpdateButton variant="modal" />
                  </div>
                </div>
              ) : isInstallable ? (
                <div className="bg-white border-2 border-[#8B1E2B]/40 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-editorial text-base font-bold text-[#1C1917]">
                      Installazione diretta disponibile
                    </p>
                    <p className="text-xs text-[#433E39] mt-0.5">
                      Installa Mivoka sul cellulare, tablet o PC come app offline con icona dedicata e tasto <strong>Aggiorna</strong> integrato.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await install();
                      if (ok) setModalOpen(false);
                    }}
                    className="touch-target inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#6D1520] transition-colors shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Installa ora</span>
                  </button>
                </div>
              ) : null}

              {/* Sezione 1: Istruzioni per piattaforma */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                    1. Installa su Cellulare, Tablet o Computer (Android, Windows e altri OS)
                  </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`touch-target flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                            : 'bg-white text-[#292524] border-[#D8D0C3] hover:bg-[#F2EEE6]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 text-xs sm:text-sm text-[#292524] leading-relaxed space-y-2.5">
                  {activeTab === 'android' && (
                    <>
                      <p className="font-semibold text-[#1C1917]">
                        Installare Mivoka su Smartphone e Tablet Android (funziona sia offline sia online):
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5">
                        <li>
                          Apri questa pagina direttamente in <strong>Google Chrome</strong> (o Samsung Internet / Edge), in una scheda normale — <strong>non</strong> in navigazione in incognito e non dentro l’anteprima di un’altra app.
                        </li>
                        <li>
                          Attendi 2–3 secondi finché in basso compare la spia verde{' '}
                          <em>“Archivio app salvato e pronto per l’uso offline”</em>.
                        </li>
                        <li>
                          {isSamsungBrowser ? (
                            <>
                              Su <strong>Samsung Internet</strong>: tocca l’icona di installazione nella barra indirizzi oppure apri il menu (<strong>≡</strong>) → <strong>Aggiungi pagina a → Schermata Home</strong>.
                            </>
                          ) : (
                            <>
                              In <strong>Google Chrome</strong>: tocca il menu in alto a destra (<strong>⋮</strong>) → <strong>Aggiungi a schermata Home</strong> → scegli <strong>Installa</strong> (o <em>Installa app</em> se compare direttamente).
                            </>
                          )}
                        </li>
                        <li>
                          L’icona <strong>Mivoka</strong> apparirà tra le tue app Android: potrai aprirla sia in viaggio <strong>senza internet</strong> (modalità aereo) sia <strong>online</strong> per aggiornare la guida con il tasto <strong>Aggiorna</strong>.
                        </li>
                      </ol>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#433E39] bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm px-3 py-2">
                        <span>
                          <strong>Nota:</strong> se Chrome propone solo <em>“Crea scorciatoia”</em> (senza <em>“Installa”</em>), controlla di non essere in Incognito o dentro un’anteprima iframe: usa <strong>Copia link app</strong> e aprilo in Chrome.
                        </span>
                        {!isInIframe && (
                          <button
                            type="button"
                            onClick={() => {
                              if (typeof navigator !== 'undefined' && navigator.clipboard) {
                                navigator.clipboard.writeText(directAppUrl).then(() => {
                                  setLinkCopied(true);
                                  window.setTimeout(() => setLinkCopied(false), 2500);
                                }).catch(() => {});
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:border-[#8B1E2B] cursor-pointer shrink-0"
                          >
                            {linkCopied ? (
                              <Check className="w-3 h-3 text-[#2F5D50]" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3 h-3" aria-hidden="true" />
                            )}
                            <span>{linkCopied ? 'Link copiato' : 'Copia link per Chrome'}</span>
                          </button>
                        )}
                      </div>
                    </>
                  )}

                  {activeTab === 'windows' && (
                    <>
                      <p className="font-semibold text-[#1C1917]">
                        Su Windows 10 / 11 (PC, notebook e tablet Windows con Edge o Chrome):
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5">
                        <li>
                          {isEdge ? (
                            <>
                              In <strong>Microsoft Edge</strong>: clicca sull’icona <strong>App disponibile (⊕ / quadrato con +)</strong> a destra della barra degli indirizzi, oppure apri <strong>⋯</strong> → <strong>App</strong> → <strong>Installa questo sito come app</strong>.
                            </>
                          ) : (
                            <>
                              In <strong>Microsoft Edge</strong> o <strong>Google Chrome</strong>: clicca su <strong>Installa ora</strong> qui sopra oppure sull’icona di installazione (<strong>⊕ / schermo con freccia</strong>) sul lato destro della barra degli indirizzi.
                            </>
                          )}
                        </li>
                        <li>
                          In alternativa in Chrome apri il menu (<strong>⋮</strong>) → <strong>Trasmetti, salva e condividi</strong> → <strong>Installa Mivoka</strong>.
                        </li>
                        <li>
                          Troverai Mivoka nel <strong>Menu Start</strong>, sul Desktop o nella barra delle applicazioni, pronta per funzionare offline e aggiornarsi con il pulsante <strong>Aggiorna</strong>.
                        </li>
                      </ol>
                    </>
                  )}

                  {activeTab === 'ios' && (
                    <>
                      <p className="font-semibold text-[#1C1917]">
                        Su iPhone (iOS) e iPad (iPadOS) con Safari:
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5">
                        <li>
                          Apri questa pagina in <strong>Safari</strong> (non da un browser interno ad altre app).
                        </li>
                        <li className="flex flex-wrap items-center gap-1">
                          <span>Tocca il pulsante</span>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F2EEE6] border border-[#D8D0C3] rounded-sm text-xs font-semibold">
                            <Share className="w-3 h-3" aria-hidden="true" />
                            Condividi
                          </span>
                          <span>nella barra in basso su iPhone (o in alto a destra su iPad).</span>
                        </li>
                        <li>
                          Scorri l’elenco e scegli <strong>Aggiungi alla schermata Home</strong>, poi conferma con <strong>Aggiungi</strong>.
                        </li>
                      </ol>
                    </>
                  )}

                  {activeTab === 'other' && (
                    <>
                      <p className="font-semibold text-[#1C1917]">
                        Su macOS (Safari / Chrome), Linux e Firefox:
                      </p>
                      <ul className="list-disc pl-5 space-y-1.5">
                        <li>
                          <strong>macOS (Safari Sonoma o successivo):</strong> dal menu in alto seleziona{' '}
                          <strong>File → Aggiungi al Dock</strong> (oppure Condividi → Aggiungi al Dock).
                        </li>
                        <li>
                          <strong>macOS / Linux (Chrome, Chromium, Brave, Edge):</strong> clicca sull’icona di installazione nella barra degli indirizzi oppure dal menu → <strong>Installa Mivoka</strong>.
                        </li>
                        <li>
                          <strong>Firefox su Android:</strong> tocca <strong>⋮</strong> → <strong>Installa</strong> o <strong>Aggiungi alla schermata Home</strong>.
                        </li>
                        <li>
                          <strong>Firefox su PC / altri sistemi:</strong> scarica qui sotto la guida portatile <code>.html</code>, apribile da qualsiasi dispositivo senza internet.
                        </li>
                      </ul>
                    </>
                  )}
                </div>
              </div>

              {/* Sezione 2: Scarica file offline universale */}
              <div className="border-t border-[#E2DBD0] pt-4 space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                  2. Scarica copia portatile offline nella memoria del telefono / PC
                </h3>
                <p className="text-xs text-[#433E39] leading-relaxed">
                  Puoi salvare l’intera guida in un unico file <code>.html</code> autonomo nella cartella Download o su iCloud/File, apribile senza internet in qualsiasi browser, oppure esportare in PDF.
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={activeCountry.printableUrl}
                    download={activeCountry.printableDownloadName}
                    target={isInIframe ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    onClick={() => {
                      setDownloadFeedback(
                        isInIframe
                          ? 'Guida aperta in una nuova scheda: dal menu del browser tocca l’icona Scarica / Salva per salvarla sul telefono.'
                          : 'Download avviato: controlla la notifica del browser o la cartella Download.'
                      );
                    }}
                    className="touch-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-[#1C1917] text-white hover:bg-[#3A3530] transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Scarica Guida {activeCountry.nameIt} (.html)</span>
                  </a>

                  {supportsShareApi && (
                    <button
                      type="button"
                      disabled={sharingFile}
                      onClick={handleSharePortableHtml}
                      className="touch-target inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-[#2F5D50] text-white hover:bg-[#23483E] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Share className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{sharingFile ? 'Preparazione…' : 'Salva su File'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      window.setTimeout(() => window.print(), 120);
                    }}
                    className="touch-target inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-white border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EEE6] transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Stampa / PDF</span>
                  </button>
                </div>

                {downloadFeedback && (
                  <p
                    role="status"
                    className="text-xs text-[#1C3D34] bg-[#EAF3EF] border border-[#2F5D50]/30 rounded-sm px-3 py-2"
                  >
                    {downloadFeedback}
                  </p>
                )}
              </div>

              {/* Stato cache Service Worker + Tasto Aggiorna */}
              <div className="border-t border-[#E2DBD0] pt-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5C554E]">
                <div className="space-y-0.5">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#292524]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        offlineReady ? 'bg-[#2F5D50]' : 'bg-[#D6B15C]'
                      }`}
                    />
                    <span>
                      {offlineReady
                        ? 'Archivio app salvato e pronto per l’uso offline.'
                        : 'Preparazione archivio offline in corso…'}
                    </span>
                  </span>
                  <p className="text-[11px] text-[#5C554E]">
                    {printableCached
                      ? 'Guida completa HTML già in cache offline.'
                      : 'Tutti i testi, mappe regionali e foto principali sono inclusi.'}
                    {lastCheckLabel ? ` · Ultimo controllo: ${lastCheckLabel}` : ''}
                  </p>
                </div>

                <PWAUpdateButton variant="modal" />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      {renderTrigger()}
      {modalContent}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-[4.75rem] sm:bottom-4 left-3 sm:left-4 z-50 flex items-center gap-2 rounded-sm bg-[#1C1917] border border-[#3D3631] px-3 py-2 text-xs font-medium text-[#FAF8F4] shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#E6CE91] shrink-0" aria-hidden="true" />
      <span>Modalità offline — Guida consultabile dai dati salvati</span>
    </div>
  );
}
