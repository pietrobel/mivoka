import React, { useEffect, useState } from 'react';
import { Heart, Maximize2, Menu, Minimize2, Search, X } from 'lucide-react';
import { ViewRoute } from '../types/guide';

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
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignora silenziosamente se l'iframe o il browser blocca la richiesta Fullscreen
    }
  };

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
    <header className="no-print shrink-0 sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E2DBD0]">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 xl:px-8 h-12 sm:h-13 flex items-center justify-between gap-4 sm:gap-6">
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
            className="h-10 sm:h-11 w-auto object-contain bg-transparent select-none"
          />
        </button>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label="Menu principale"
          className="hidden xl:flex items-center gap-5 text-xs xl:text-sm font-medium text-[#433E39]"
        >
          {navItems.map((item) => {
            const isActive = item.activeViews.includes(currentRoute.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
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
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] px-2.5 text-sm text-[#433E39] hover:text-[#1C1917] rounded-sm border border-[#E2DBD0] bg-white hover:bg-[#F2EEE6] transition-colors cursor-pointer"
            aria-label="Cerca città, monumenti o parchi"
            title="Cerca (nome italiano o polacco)"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden md:inline ml-1.5 text-xs font-medium whitespace-nowrap">
              Cerca
            </span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] px-2.5 text-xs font-medium text-[#433E39] hover:text-[#1C1917] rounded-sm border border-[#E2DBD0] bg-white hover:bg-[#F2EEE6] transition-colors cursor-pointer"
            aria-label={isFullscreen ? 'Esci da schermo intero' : 'Attiva schermo intero'}
            title={isFullscreen ? 'Esci da schermo intero' : 'Schermo intero'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden 2xl:inline ml-1.5 whitespace-nowrap">
              {isFullscreen ? 'Riduci' : 'Schermo intero'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ view: 'favorites' })}
            className={`hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute.view === 'favorites'
                ? 'bg-[#F2EEE6] border-[#8B1E2B] text-[#8B1E2B]'
                : 'bg-white border-[#E2DBD0] text-[#433E39] hover:bg-[#F2EEE6]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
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
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 text-xs font-semibold rounded-sm bg-[#8B1E2B] text-white hover:bg-[#6D1520] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Il mio viaggio</span>
            {tripCount > 0 && (
              <span className="tabular-nums opacity-90">({tripCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] text-[#1C1917] border border-[#E2DBD0] bg-white rounded-sm cursor-pointer"
            aria-label="Apri menu di navigazione"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile/tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E2DBD0] bg-[#FAF8F4] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = item.activeViews.includes(currentRoute.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full text-left px-3 py-2.5 min-h-[44px] text-sm rounded-sm transition-colors flex items-center justify-between ${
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
            className="w-full text-left px-3 py-2.5 min-h-[44px] text-sm rounded-sm text-[#292524] hover:bg-[#F2EEE6] flex items-center justify-between"
          >
            <span>Preferiti</span>
            <span className="tabular-nums text-xs text-[#5C554E]">
              {favoritesCount}
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
