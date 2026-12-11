import React from 'react';
import { COUNTRIES } from '../data/countries';
import { useOptionalGuide } from '../state/guideStore';
import { ViewRoute } from '../types/guide';

export function Footer({ onNavigate }: { onNavigate: (route: ViewRoute) => void }) {
  const guide = useOptionalGuide();
  const activePack = guide?.activePack || null;
  const activeCountry = guide?.activeCountry || COUNTRIES[0];
  const regionsCount = guide?.voivodeships.length || 16;

  return (
    <footer className="no-print shrink-0 border-t border-[#E2DBD0] bg-[#F2EEE6] mt-10 lg:mt-0">
      {/* Barra compatta 16:9 su desktop */}
      <div className="hidden lg:flex w-full max-w-[1920px] mx-auto px-6 xl:px-8 h-8 items-center justify-between gap-4 text-[11px] text-[#5C554E]">
        <div className="flex items-center gap-3 min-w-0 truncate">
          <img
            src="/assets/aistudio/copilot_image_1796059878962_772415ac.png"
            alt="Mivoka"
            className="h-6 w-auto shrink-0 object-contain bg-transparent"
          />
          <span>·</span>
          <span className="truncate">
            {activePack
              ? `Guida della ${activeCountry.nameIt} offline in lingua italiana`
              : 'Mivoka — Hub guide turistiche europee offline in italiano'}
          </span>
          <span>·</span>
          <span className="truncate">
            Orari e tariffe soggetti a variazioni: verificare sui siti ufficiali.
          </span>
        </div>

        <nav
          aria-label="Collegamenti rapidi piè di pagina"
          className="flex items-center gap-3.5 shrink-0 font-medium text-[#292524]"
        >
          <button
            type="button"
            onClick={() => onNavigate({ view: 'library' })}
            className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Libreria Guide
          </button>
          {activePack && (
            <>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'unesco' })}
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                UNESCO
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'nature' })}
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Natura
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'culture' })}
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Cultura
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'practical' })}
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Info pratiche
              </button>
              <a
                href={activeCountry.printableUrl}
                className="text-[#8B1E2B] font-semibold hover:underline"
              >
                Guida da stampare (A4)
              </a>
              <a
                href={activeCountry.printableUrl}
                download={activeCountry.printableDownloadName}
                className="text-[#2F5D50] font-semibold hover:underline"
              >
                Scarica offline (.html)
              </a>
            </>
          )}
        </nav>
      </div>

      {/* Footer esteso per tablet/smartphone */}
      <div className="lg:hidden pb-[4.5rem] sm:pb-0 safe-area-bottom">
        <div className="w-full max-w-[120rem] mx-auto px-[1rem] sm:px-[1.5rem] py-[2rem] grid grid-cols-1 md:grid-cols-4 gap-[1.5rem] text-[0.875rem]">
          <div className="md:col-span-2">
            <img
              src="/assets/aistudio/copilot_image_1796059878962_772415ac.png"
              alt="Mivoka — Guide turistiche offline"
              className="h-14 w-auto object-contain bg-transparent"
            />
            <p className="text-[#433E39] mt-2 leading-relaxed max-w-md">
              {activePack
                ? `Guida turistica digitale della ${activeCountry.nameIt} in lingua italiana, consultabile offline con stampa A4 dedicata.`
                : 'Applicazione unica per scaricare e consultare offline guide turistiche europee in lingua italiana.'}
            </p>
          </div>
          {activePack ? (
            <>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                  Sezioni
                </p>
                <ul className="space-y-1.5 text-[#292524] text-xs">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'voivodeships' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      {regionsCount} {activeCountry.regionUnitPlural}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'unesco' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      Patrimonio UNESCO
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'nature' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      Turismo Naturalistico
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'culture' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      Storia e Cultura
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-2">
                  Pianificazione
                </p>
                <ul className="space-y-1.5 text-[#292524] text-xs">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'library' })}
                      className="hover:text-[#8B1E2B] hover:underline font-semibold"
                    >
                      Libreria Guide (Cambia paese)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'itineraries' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      Itinerari Tematici
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'my-trip' })}
                      className="hover:text-[#8B1E2B] hover:underline"
                    >
                      Il mio viaggio
                    </button>
                  </li>
                  <li>
                    <a
                      href={activeCountry.printableUrl}
                      className="text-[#8B1E2B] font-semibold hover:underline"
                    >
                      Guida da stampare (A4)
                    </a>
                  </li>
                  <li>
                    <a
                      href={activeCountry.printableUrl}
                      download={activeCountry.printableDownloadName}
                      className="text-[#2F5D50] font-semibold hover:underline"
                    >
                      Scarica guida offline (.html)
                    </a>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <div className="md:col-span-2 flex items-center">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'library' })}
                className="px-4 py-2 text-xs font-semibold rounded-sm bg-[#8B1E2B] text-white"
              >
                Apri Libreria delle Guide
              </button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
