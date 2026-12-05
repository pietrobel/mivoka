import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Compass, Map as MapIcon, Menu, Printer, X } from 'lucide-react';
import { VOIVODESHIPS } from '../data/voivodships';
import { PLACES } from '../data/places';
import { ViewRoute } from '../types/guide';
import { PWAInstallButton } from './PWAInstallButton';
import { PWAUpdateButton } from './PWAUpdateButton';

interface SidebarNavProps {
  currentRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
}

export function SidebarNav({ currentRoute, onNavigate }: SidebarNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [regionsExpanded, setRegionsExpanded] = useState(true);

  const startingCities = [
    { id: 'varsavia', label: 'Varsavia (Warszawa)' },
    { id: 'breslavia', label: 'Breslavia (Wrocław)' },
    { id: 'cracovia', label: 'Cracovia (Kraków)' },
    { id: 'danzica', label: 'Danzica (Gdańsk)' },
  ];

  const handleGo = (route: ViewRoute) => {
    onNavigate(route);
    setDrawerOpen(false);
  };

  const renderContent = (compactDesktop = false) => (
    <div className={compactDesktop ? 'flex flex-col h-full min-h-0 gap-3 text-xs' : 'space-y-5 text-xs'}>
      {/* Città di partenza */}
      <div className="shrink-0">
        <p className="font-semibold uppercase tracking-wider text-[10px] text-[#5C554E] mb-1.5">
          Città di partenza
        </p>
        <ul className="space-y-0.5">
          {startingCities.map((c) => {
            const active =
              currentRoute.view === 'city' && currentRoute.cityId === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => handleGo({ view: 'city', cityId: c.id })}
                  className={`w-full text-left px-2 py-1.5 rounded-sm transition-colors cursor-pointer text-[11px] xl:text-xs ${
                    active
                      ? 'bg-[#8B1E2B] text-white font-semibold'
                      : 'text-[#1C1917] hover:bg-[#F2EEE6]'
                  }`}
                >
                  {c.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mappa e ricerca */}
      <div className="border-t border-[#E2DBD0] pt-2.5 space-y-0.5 shrink-0">
        <button
          type="button"
          onClick={() => handleGo({ view: 'map' })}
          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm transition-colors cursor-pointer text-[11px] xl:text-xs ${
            currentRoute.view === 'map'
              ? 'bg-[#EFE7DF] text-[#8B1E2B] font-semibold'
              : 'text-[#1C1917] hover:bg-[#F2EEE6]'
          }`}
        >
          <MapIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Mappa dei 16 voivodati</span>
        </button>
        <button
          type="button"
          onClick={() => handleGo({ view: 'explore' })}
          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm transition-colors cursor-pointer text-[11px] xl:text-xs ${
            currentRoute.view === 'explore'
              ? 'bg-[#EFE7DF] text-[#8B1E2B] font-semibold'
              : 'text-[#1C1917] hover:bg-[#F2EEE6]'
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Indice, stelle e filtri</span>
        </button>
        <a
          href="/mivoka-guida-da-stampare.html"
          className="w-full flex items-center gap-2 px-2 py-1.5 rounded-sm transition-colors text-[11px] xl:text-xs text-[#8B1E2B] font-semibold hover:bg-[#F2EEE6]"
        >
          <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Guida da stampare (A4)</span>
        </a>
        <PWAInstallButton
          variant="sidebar"
          onActionTaken={() => setDrawerOpen(false)}
        />
        <PWAUpdateButton
          variant="sidebar"
          onActionTaken={() => setDrawerOpen(false)}
        />
      </div>

      {/* 16 Voivodati */}
      <div className="border-t border-[#E2DBD0] pt-2.5 flex-1 min-h-0 flex flex-col">
        <button
          type="button"
          onClick={() => setRegionsExpanded((v) => !v)}
          className="w-full flex items-center justify-between font-semibold uppercase tracking-wider text-[10px] text-[#5C554E] mb-1.5 shrink-0 cursor-pointer"
        >
          <span>I 16 Voivodati</span>
          {regionsExpanded ? (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        {regionsExpanded && (
          <ul
            className={`space-y-0.5 pr-0.5 ${
              compactDesktop
                ? 'flex-1 min-h-0 overflow-y-auto mivoka-scroll'
                : 'max-h-[54vh] overflow-y-auto'
            }`}
          >
            {VOIVODESHIPS.map((v, idx) => {
              const isSelected =
                currentRoute.view === 'voivodeship' &&
                currentRoute.voivodeshipId === v.id;
              const count = PLACES.filter((p) => p.voivodeshipId === v.id).length;
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() =>
                      handleGo({ view: 'voivodeship', voivodeshipId: v.id })
                    }
                    className={`w-full text-left px-2 py-1 rounded-sm flex items-center justify-between gap-1.5 transition-colors cursor-pointer text-[11px] ${
                      isSelected
                        ? 'bg-[#EFE7DF] text-[#8B1E2B] font-semibold'
                        : 'text-[#292524] hover:bg-[#F2EEE6]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="tabular-nums text-[#787067] mr-1">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {v.nameIt}
                    </span>
                    <span className="tabular-nums text-[10px] text-[#5C554E] shrink-0">
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Pulsante menu laterale compatto per schermi medi/piccoli */}
      <div className="no-print lg:hidden mb-3">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-white border border-[#D8D0C3] text-[#1C1917] rounded-sm hover:border-[#8B1E2B] cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#8B1E2B]" aria-hidden="true" />
          <span>Menu laterale: Varsavia, Breslavia, Cracovia, Danzica e 16 Voivodati</span>
        </button>
      </div>

      {/* Menu laterale fisso su desktop (formato 16:9) */}
      <aside
        aria-label="Navigazione rapida regioni e città"
        className="no-print hidden lg:flex lg:flex-col w-56 xl:w-60 shrink-0 lg:h-full min-h-0"
      >
        <div className="flex-1 min-h-0 bg-white border border-[#E2DBD0] rounded-sm p-3 overflow-hidden flex flex-col">
          {renderContent(true)}
        </div>
      </aside>

      {/* Drawer scorrevole su tablet/smartphone */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-black/45 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu laterale dei voivodati"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-[#FAF8F4] h-full p-4 overflow-y-auto border-r border-[#E2DBD0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2DBD0]">
              <span className="font-editorial text-lg font-bold text-[#8B1E2B]">
                Atlante Polonia
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-[#5C554E] hover:text-[#1C1917] cursor-pointer"
                aria-label="Chiudi menu laterale"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {renderContent()}
          </div>
        </div>
      )}
    </>
  );
}
