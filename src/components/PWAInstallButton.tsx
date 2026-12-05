import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Download,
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
import { DetectedPlatform, usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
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
  onActionTaken?: () => void;
}

export function PWAInstallButton({
  variant = 'header',
  onActionTaken,
}: PWAInstallButtonProps) {
  const {
    isInstallable,
    isInstalled,
    offlineReady,
    isTablet,
    isSamsungBrowser,
    isEdge,
    isFirefox,
    platform,
    install,
  } = usePWAInstall();

  const { printableCached, lastCheckedAt } = usePWAUpdate();

  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<GuideTab>(() =>
    defaultTabForPlatform(platform, isFirefox)
  );

  useEffect(() => {
    setActiveTab(defaultTabForPlatform(platform, isFirefox));
  }, [platform, isFirefox]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  // Nasconde il controllo primario di installazione quando l'app gira già in modalità standalone
  if (isInstalled && (variant === 'header' || variant === 'mobile-menu')) {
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

  const label = isInstallable
    ? 'Installa App'
    : variant === 'action'
      ? 'Installa su Tablet / Scarica Offline'
      : 'Installa / Tablet';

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
                ? 'Installa App su tablet / telefono'
                : 'Installa su tablet o scarica offline'}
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
          className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#2F5D50] text-white rounded-sm hover:bg-[#23483E] transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </button>
      );
    }

    // Default: 'header'
    return (
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="touch-target lg:min-h-[2.25rem] inline-flex items-center justify-center px-[0.625rem] text-[0.75rem] font-semibold rounded-sm border border-[#8B1E2B]/35 bg-[#FAF4EC] text-[#8B1E2B] hover:bg-[#8B1E2B] hover:text-white transition-colors cursor-pointer shrink-0"
        aria-label={
          isInstallable
            ? 'Installa Mivoka come app sul tablet o PC'
            : 'Installa su tablet o scarica Mivoka offline'
        }
        title={
          isInstallable
            ? 'Installa Mivoka come app offline'
            : 'Installa su tablet / PC o scarica offline'
        }
      >
        <Download className="w-[1rem] h-[1rem] shrink-0" aria-hidden="true" />
        <span className="hidden md:inline ml-[0.375rem] whitespace-nowrap">
          {isInstallable ? 'Installa App' : 'Installa / Scarica'}
        </span>
      </button>
    );
  };

  // Priorità esplicita: 1. Android (Tablet & Smartphone) -> 2. Windows -> 3. iPad/iPhone -> 4. Altri OS
  const tabs: {
    id: GuideTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'android',
      label: isTablet && platform === 'android' ? 'Android Tablet' : 'Android',
      icon: Tablet,
    },
    { id: 'windows', label: 'Windows', icon: Laptop },
    { id: 'ios', label: 'iPad / iPhone', icon: Smartphone },
    { id: 'other', label: 'Mac / Linux / Altri', icon: Globe },
  ];

  const lastCheckLabel = lastCheckedAt
    ? new Date(lastCheckedAt).toLocaleTimeString('it-IT', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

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
                  Mivoka · App Offline per Tablet &amp; Desktop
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
                      Installa Mivoka sul tablet o PC come app offline con icona dedicata e tasto <strong>Aggiorna</strong> integrato.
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

              {/* Sezione 1: Istruzioni per piattaforma (Priorità Android -> Windows -> Altri OS) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                    1. Installa su Tablet o Computer (Android, Windows e altri OS)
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
                        Su Tablet e Smartphone Android (Chrome, Samsung Internet, Edge):
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5">
                        <li>
                          Se vedi il pulsante <strong>Installa ora</strong> qui sopra, toccalo per salvare l’app sul tablet in un solo passaggio.
                        </li>
                        <li>
                          {isSamsungBrowser ? (
                            <>
                              Su <strong>Samsung Internet</strong>: tocca l’icona di download nella barra degli indirizzi oppure apri il menu (<strong>≡</strong>) → <strong>Aggiungi pagina a → Schermata Home</strong>.
                            </>
                          ) : (
                            <>
                              In <strong>Google Chrome</strong> (o Edge) su tablet Android: tocca l’icona di installazione nella barra indirizzi in alto a destra oppure apri il menu (<strong>⋮</strong>) → <strong>Installa app</strong> / <strong>Aggiungi a schermata Home</strong>.
                            </>
                          )}
                        </li>
                        <li>
                          L’icona <strong>Mivoka</strong> apparirà tra le tue app Android, si aprirà a schermo intero anche in modalità aereo e conserverà il tasto <strong>Aggiorna</strong> in alto per aggiornare la guida quando torni sotto Wi-Fi.
                        </li>
                      </ol>
                      <p className="text-[11px] text-[#5C554E] bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm px-3 py-2">
                        Suggerimento tablet Android: se su Chrome vedi <em>“Aggiungi a schermata Home”</em> invece di <em>“Installa app”</em>, attendi qualche secondo che la barra offline diventi verde e riprova, oppure disattiva temporaneamente l’opzione “Sito desktop”.
                      </p>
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
                        Su iPad (iPadOS) e iPhone (iOS) con Safari:
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5">
                        <li>
                          Apri questa pagina con <strong>Safari</strong>.
                        </li>
                        <li className="flex flex-wrap items-center gap-1">
                          <span>Tocca il pulsante</span>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F2EEE6] border border-[#D8D0C3] rounded-sm text-xs font-semibold">
                            <Share className="w-3 h-3" aria-hidden="true" />
                            Condividi
                          </span>
                          <span>in alto a destra su iPad (o nella barra in basso su iPhone).</span>
                        </li>
                        <li>
                          Scegli <strong>Aggiungi alla schermata Home</strong> e conferma con <strong>Aggiungi</strong>.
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
                  2. Scarica guida portatile offline per qualsiasi dispositivo
                </h3>
                <p className="text-xs text-[#433E39] leading-relaxed">
                  Puoi anche salvare una copia HTML autonoma nella memoria del tablet o su chiavetta USB, apribile offline in qualsiasi browser, oppure esportare in PDF.
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const res = await fetch('/mivoka-guida-da-stampare.html');
                        if (!res.ok) throw new Error('download-failed');
                        const blob = await res.blob();
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'Mivoka-Guida-Polonia-Completa.html';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
                        setModalOpen(false);
                      } catch {
                        window.location.assign('/mivoka-guida-da-stampare.html');
                      }
                    }}
                    className="touch-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-[#1C1917] text-white hover:bg-[#3A3530] transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Scarica Guida Completa (.html)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      window.setTimeout(() => window.print(), 120);
                    }}
                    className="touch-target inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm bg-white border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EEE6] transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Stampa / Salva PDF</span>
                  </button>
                </div>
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
