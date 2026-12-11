import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Download, Globe2, Heart, Library, Maximize2, Menu, Minimize2, Search, X } from 'lucide-react';
import { useFullscreen, IOS_FULLSCREEN_HINT } from '../hooks/useFullscreen';
import { useOptionalGuide } from '../state/guideStore';
import { CountryId, ViewRoute } from '../types/guide';
import { PWAInstallButton } from './PWAInstallButton';
import { PWAUpdateButton } from './PWAUpdateButton';

interface HeaderProps {
  currentRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  favoritesCount: number;
  tripCount: number;
  onOpenSearch: () => void;
}

export function Header({
  currentRoute,
  onNavigate,
  favoritesCount,
  tripCount,
  onOpenSearch,
}: HeaderProps) {
  const guide = useOptionalGuide();
  const activePack = guide?.activePack || null;
  const activeCountry = guide?.activeCountry;
  const countries = guide?.countries || [];
  const installedGuides = guide?.installedGuides || {};
  const busyCountryId = guide?.busyCountryId || null;
  const updatesCount = guide
    ? Object.values(guide.updatesAvailable).filter(Boolean).length
    : 0;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const {
    isFullscreen,
    fallbackHintVisible,
    toggleFullscreen,
    dismissHint,
  } = useFullscreen();

  useEffect(() => {
    if (!switcherOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [switcherOpen]);

  const showLibraryNav = currentRoute.view === 'library' || !activePack;

  const navItems: { label: string; route: ViewRoute; activeViews: string[] }[] = !showLibraryNav
    ? [
        {
          label: `Esplora ${activeCountry?.nameIt || ''}`,
          route: { view: 'explore' },
          activeViews: ['explore', 'unesco', 'nature', 'culture'],
        },
        {
          label: 'Mappa interattiva',
          route: { view: 'map' },
          activeViews: ['map'],
        },
        {
          label: 'Città e località',
          route: { view: 'cities' },
          activeViews: ['cities', 'city', 'place'],
        },
        {
          label: activeCountry?.regionNavLabel || 'Regioni',
          route: { view: 'voivodeships' },
          activeViews: ['voivodeships', 'voivodeship'],
        },
        {
          label: 'Itinerari',
          route: { view: 'itineraries' },
          activeViews: ['itineraries'],
        },
        {
          label: 'Info pratiche',
          route: { view: 'practical' },
          activeViews: ['practical'],
        },
      ]
    : [
        {
          label: `Libreria Guide (${countries.length})`,
          route: { view: 'library' },
          activeViews: ['library'],
        },
      ];

  const handleNav = (route: ViewRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setSwitcherOpen(false);
  };

  const handleSelectCountry = async (countryId: CountryId) => {
    if (!guide) return;
    setSwitcherOpen(false);
    setMobileMenuOpen(false);
    const ok = await guide.openCountry(countryId);
    if (ok) {
      onNavigate({ view: 'home' });
    } else {
      onNavigate({ view: 'library' });
    }
  };

  return (
    <header className="no-print shrink-0 sticky top-0 z-40 safe-area-top bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E2DBD0]">
      <div className="w-full max-w-[120rem] mx-auto px-[0.75rem] sm:px-[1.5rem] xl:px-[2rem] min-h-[3.25rem] py-[0.25rem] flex items-center justify-between gap-[0.5rem] sm:gap-[1.25rem]">
        {/* Zone 1: Brand logo + Active Country & Library Switcher */}
        <div className="flex items-center gap-[0.5rem] sm:gap-[0.75rem] shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ view: 'library' })}
            className="inline-flex items-center shrink-0 cursor-pointer bg-transparent focus:outline-none"
            aria-label="Mivoka — Apri Libreria delle Guide"
            title="Mivoka — Libreria delle Guide Online e Offline"
          >
            <img
              src="/assets/aistudio/copilot_image_1796059878962_772415ac.png"
              alt="Mivoka — Guide Turistiche Online e Offline"
              className="h-[2.375rem] sm:h-[2.75rem] w-auto object-contain bg-transparent select-none"
            />
          </button>

          <div className="relative" ref={switcherRef}>
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              aria-expanded={switcherOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-[0.375rem] min-h-[2.25rem] px-[0.625rem] text-[0.75rem] font-semibold rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute.view === 'library'
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:border-[#8B1E2B] hover:text-[#8B1E2B]'
              }`}
              title="Cambia paese o apri la Libreria Guide (Polonia · Germania)"
            >
              <Globe2 className="w-[0.875rem] h-[0.875rem] shrink-0" aria-hidden="true" />
              <span>
                {currentRoute.view === 'library' || !activePack || !activeCountry
                  ? `Libreria (${countries.length})`
                  : `${activeCountry.nameIt}`}
              </span>
              <span className="hidden md:inline text-[0.6875rem] opacity-80 font-normal">
                · Cambia guida
              </span>
              {updatesCount > 0 && (
                <span className="ml-0.5 text-[0.6875rem] font-bold opacity-90">
                  · Agg.
                </span>
              )}
              <ChevronDown className="w-[0.875rem] h-[0.875rem] shrink-0 opacity-80" aria-hidden="true" />
            </button>

            {switcherOpen && (
              <div
                role="menu"
                aria-label="Seleziona guida nazionale"
                className="absolute left-0 mt-1.5 w-72 bg-white border border-[#D8D0C3] rounded-sm shadow-lg z-50 overflow-hidden"
              >
                <div className="px-3 py-2 bg-[#FAF8F4] border-b border-[#E2DBD0] text-[10px] font-semibold uppercase tracking-wider text-[#5C554E]">
                  Guide nazionali disponibili ({countries.length})
                </div>

                <div className="divide-y divide-[#EFEAE0]">
                  {countries.map((c) => {
                    const isInstalled = Boolean(installedGuides[c.id]);
                    const isActive =
                      currentRoute.view !== 'library' &&
                      activePack?.countryId === c.id &&
                      activeCountry?.id === c.id;
                    const isBusy = busyCountryId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="menuitem"
                        disabled={Boolean(busyCountryId)}
                        onClick={() => void handleSelectCountry(c.id)}
                        className={`w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:opacity-50 ${
                          isActive ? 'bg-[#FAF0F1]' : 'hover:bg-[#FAF8F4]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                            <span>{c.nameIt}</span>
                            <span className="font-normal text-[#5C554E]">({c.nativeName})</span>
                          </div>
                          <div className="text-[11px] text-[#5C554E] truncate mt-0.5">
                            {isBusy
                              ? 'Apertura in corso…'
                              : isActive
                              ? 'Guida attiva · Apri copertina'
                              : isInstalled
                              ? 'Pronta online e offline · Apri'
                              : `Disponibile online · Apri (~${c.estimatedSizeMb.toFixed(1).replace('.', ',')} MB)`}
                          </div>
                        </div>
                        <span className="shrink-0 text-[#8B1E2B]">
                          {isActive ? (
                            <Check className="w-4 h-4" aria-hidden="true" />
                          ) : !isInstalled ? (
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav({ view: 'library' })}
                  className="w-full text-left px-3 py-2.5 bg-[#FAF8F4] border-t border-[#E2DBD0] text-xs font-semibold text-[#8B1E2B] hover:bg-[#EFEAE0] flex items-center gap-2 cursor-pointer"
                >
                  <Library className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Apri Libreria Guide (scarica, aggiorna, gestisci)</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label="Menu principale"
          className="hidden xl:flex items-center gap-[1.15rem] text-[0.875rem] font-medium text-[#433E39]"
        >
          {navItems.map((item) => {
            const isActive = item.activeViews.includes(currentRoute.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`whitespace-nowrap shrink-0 py-[0.25rem] border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#8B1E2B] text-[#8B1E2B] font-semibold'
                    : 'border-transparent hover:text-[#1C1917] hover:border-[#D6CEC2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {showLibraryNav &&
            countries.map((c) => (
              <button
                key={c.id}
                type="button"
                disabled={Boolean(busyCountryId)}
                onClick={() => void handleSelectCountry(c.id)}
                className="whitespace-nowrap shrink-0 py-[0.25rem] border-b-2 border-transparent hover:text-[#8B1E2B] hover:border-[#8B1E2B] transition-colors cursor-pointer disabled:opacity-50"
              >
                Guida {c.nameIt}
              </button>
            ))}
        </nav>

        {/* Zone 3: Search, Fullscreen, Update/Install, Preferiti & Il mio viaggio */}
        <div className="flex items-center gap-[0.375rem] sm:gap-[0.5rem] shrink-0">
          {activePack && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="touch-target lg:min-h-[2.25rem] lg:min-w-[2.25rem] inline-flex items-center justify-center px-[0.625rem] text-[0.875rem] text-[#433E39] hover:text-[#1C1917] rounded-sm border border-[#E2DBD0] bg-white hover:bg-[#F2EEE6] transition-colors cursor-pointer"
              aria-label="Cerca città, monumenti o parchi"
              title={`Cerca (nome italiano o ${activeCountry?.speechLabel || 'locale'})`}
            >
              <Search className="w-[1rem] h-[1rem]" aria-hidden="true" />
              <span className="hidden md:inline ml-[0.375rem] text-[0.75rem] font-medium whitespace-nowrap">
                Cerca
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="touch-target lg:min-h-[2.25rem] lg:min-w-[2.25rem] inline-flex items-center justify-center px-[0.625rem] text-[0.75rem] font-medium text-[#433E39] hover:text-[#1C1917] rounded-sm border border-[#E2DBD0] bg-white hover:bg-[#F2EEE6] transition-colors cursor-pointer"
            aria-label={isFullscreen ? 'Esci da schermo intero' : 'Attiva schermo intero'}
            title={isFullscreen ? 'Esci da schermo intero' : 'Schermo intero'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-[1rem] h-[1rem]" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-[1rem] h-[1rem]" aria-hidden="true" />
            )}
            <span className="hidden lg:inline ml-[0.375rem] whitespace-nowrap">
              {isFullscreen ? 'Riduci' : 'Schermo intero'}
            </span>
          </button>

          <PWAUpdateButton variant="header" />
          <PWAInstallButton variant="header" />

          {activePack && (
            <>
              <button
                type="button"
                onClick={() => handleNav({ view: 'favorites' })}
                className={`hidden sm:inline-flex items-center gap-[0.375rem] min-h-[2.75rem] lg:min-h-[2.25rem] px-[0.75rem] text-[0.75rem] font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                  currentRoute.view === 'favorites'
                    ? 'bg-[#F2EEE6] border-[#8B1E2B] text-[#8B1E2B]'
                    : 'bg-white border-[#E2DBD0] text-[#433E39] hover:bg-[#F2EEE6]'
                }`}
              >
                <Heart className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                <span>Preferiti</span>
                {favoritesCount > 0 && (
                  <span className="tabular-nums font-semibold text-[#8B1E2B]">
                    ({favoritesCount})
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleNav({ view: 'my-trip' })}
                className="hidden sm:inline-flex items-center gap-[0.375rem] min-h-[2.75rem] lg:min-h-[2.25rem] px-[0.75rem] text-[0.75rem] font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#6D1520] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Il mio viaggio</span>
                {tripCount > 0 && (
                  <span className="tabular-nums opacity-90">({tripCount})</span>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden touch-target inline-flex items-center justify-center text-[#1C1917] border border-[#E2DBD0] bg-white rounded-sm cursor-pointer"
            aria-label="Apri menu di navigazione"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-[1.25rem] h-[1.25rem]" aria-hidden="true" />
            ) : (
              <Menu className="w-[1.25rem] h-[1.25rem]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {fallbackHintVisible && (
        <div
          role="status"
          className="bg-[#1C1917] text-[#FAF8F4] border-t border-[#3D3631] px-[1rem] py-[0.5rem] text-[0.75rem] flex items-center justify-between gap-[0.75rem]"
        >
          <span>{IOS_FULLSCREEN_HINT}</span>
          <button
            type="button"
            onClick={dismissHint}
            className="touch-target inline-flex items-center justify-center px-[0.5rem] text-[#FAF8F4] hover:bg-[#2D2723] rounded-sm cursor-pointer shrink-0"
            aria-label="Chiudi avviso schermo intero"
          >
            <X className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Compact mobile/tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E2DBD0] bg-[#FAF8F4] px-[1rem] py-[0.75rem] space-y-[0.25rem]">
          <button
            type="button"
            onClick={() => handleNav({ view: 'library' })}
            className={`touch-target w-full text-left px-[0.75rem] py-[0.625rem] text-[0.875rem] rounded-sm transition-colors flex items-center justify-between ${
              currentRoute.view === 'library'
                ? 'bg-[#EFE7DF] text-[#8B1E2B] font-semibold'
                : 'text-[#292524] font-semibold hover:bg-[#F2EEE6]'
            }`}
          >
            <span>Libreria Guide ({countries.length} nazioni)</span>
          </button>

          <div className="grid grid-cols-2 gap-1.5 py-1">
            {countries.map((c) => {
              const isInstalled = Boolean(installedGuides[c.id]);
              const isActive = currentRoute.view !== 'library' && activePack?.countryId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => void handleSelectCountry(c.id)}
                  className={`px-2.5 py-2 text-left rounded-sm border text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#8B1E2B] text-white border-[#8B1E2B] font-semibold'
                      : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:border-[#8B1E2B]'
                  }`}
                >
                  <div className="font-semibold">{c.nameIt}</div>
                  <div className={`text-[10px] ${isActive ? 'text-white/85' : 'text-[#5C554E]'}`}>
                    {isActive ? 'Attiva' : isInstalled ? 'Online & offline' : 'Apri online'}
                  </div>
                </button>
              );
            })}
          </div>

          {activePack && (
            <>
              {navItems.map((item) => {
                const isActive = item.activeViews.includes(currentRoute.view);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`touch-target w-full text-left px-[0.75rem] py-[0.625rem] text-[0.875rem] rounded-sm transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#EFE7DF] text-[#8B1E2B] font-semibold'
                        : 'text-[#292524] hover:bg-[#F2EEE6]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav({ view: 'favorites' })}
                className="touch-target w-full text-left px-[0.75rem] py-[0.625rem] text-[0.875rem] rounded-sm text-[#292524] hover:bg-[#F2EEE6] flex items-center justify-between"
              >
                <span>Preferiti</span>
                <span className="tabular-nums text-[0.75rem] text-[#5C554E]">
                  {favoritesCount}
                </span>
              </button>
            </>
          )}

          <div className="pt-[0.25rem] space-y-[0.375rem]">
            <PWAUpdateButton
              variant="mobile-menu"
              onActionTaken={() => setMobileMenuOpen(false)}
            />
            <PWAInstallButton
              variant="mobile-menu"
              onActionTaken={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
}
