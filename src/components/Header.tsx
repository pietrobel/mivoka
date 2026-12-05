import React, { useState } from 'react';
import { Heart, Maximize2, Menu, Minimize2, Search, X } from 'lucide-react';
import { ViewRoute } from '../types/guide';
import { IOS_FULLSCREEN_HINT, useFullscreen } from '../hooks/useFullscreen';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    isFullscreen,
    fallbackHintVisible,
    toggleFullscreen,
    dismissHint,
  } = useFullscreen();

  const navItems: { label: string; route: ViewRoute; activeViews: string[] }[] = [
    {
      label: 'Esplora la Polonia',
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
      label: 'Regioni e voivodati',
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
  ];

  const handleNav = (route: ViewRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print shrink-0 sticky top-0 z-40 safe-area-top bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E2DBD0]">
      <div className="w-full max-w-[120rem] mx-auto px-[0.75rem] sm:px-[1.5rem] xl:px-[2rem] min-h-[3.25rem] py-[0.25rem] flex items-center justify-between gap-[0.5rem] sm:gap-[1.5rem]">
        {/* Zone 1: Transparent brand logo */}
        <button
          type="button"
          onClick={() => handleNav({ view: 'home' })}
          className="inline-flex items-center shrink-0 cursor-pointer bg-transparent focus:outline-none"
          aria-label="Mivoka — Torna alla pagina iniziale"
          title="Mivoka — Guida turistica online"
        >
          <img
            src="/assets/aistudio/copilot_image_1796059878962_772415ac.png"
            alt="Mivoka — Guida turistica online"
            className="h-[2.375rem] sm:h-[2.75rem] w-auto object-contain bg-transparent select-none"
          />
        </button>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label="Menu principale"
          className="hidden xl:flex items-center gap-[1.25rem] text-[0.875rem] font-medium text-[#433E39]"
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
        </nav>

        {/* Zone 3: Search, Fullscreen, Preferiti & Il mio viaggio */}
        <div className="flex items-center gap-[0.375rem] sm:gap-[0.5rem] shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="touch-target lg:min-h-[2.25rem] lg:min-w-[2.25rem] inline-flex items-center justify-center px-[0.625rem] text-[0.875rem] text-[#433E39] hover:text-[#1C1917] rounded-sm border border-[#E2DBD0] bg-white hover:bg-[#F2EEE6] transition-colors cursor-pointer"
            aria-label="Cerca città, monumenti o parchi"
            title="Cerca (nome italiano o polacco)"
          >
            <Search className="w-[1rem] h-[1rem]" aria-hidden="true" />
            <span className="hidden md:inline ml-[0.375rem] text-[0.75rem] font-medium whitespace-nowrap">
              Cerca
            </span>
          </button>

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
