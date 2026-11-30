import React from 'react';
import { ViewRoute } from '../types/guide';

export function Footer({ onNavigate }: { onNavigate: (route: ViewRoute) => void }) {
  return (
    <footer className="no-print border-t border-[#E2DBD0] bg-[#F2EEE6] mt-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 xl:px-10 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div className="md:col-span-2">
          <p className="font-editorial text-xl font-bold text-[#8B1E2B]">Mivoka</p>
          <p className="text-[#433E39] mt-2 leading-relaxed max-w-md">
            Guida turistica digitale della Polonia in lingua italiana. Progettata per funzionare anche in modalità offline sul dispositivo durante il viaggio, con stampa A4 dedicata per città, regioni e itinerari.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-3">
            Sezioni della guida
          </p>
          <ul className="space-y-2 text-[#292524]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'voivodeships' })}
                className="hover:text-[#8B1E2B] hover:underline"
              >
                I 16 Voivodati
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
                Storia e Cultura Polacca
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-3">
            Pianificazione
          </p>
          <ul className="space-y-2 text-[#292524]">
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
              <button
                type="button"
                onClick={() => onNavigate({ view: 'favorites' })}
                className="hover:text-[#8B1E2B] hover:underline"
              >
                Preferiti e Cronologia
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'practical' })}
                className="hover:text-[#8B1E2B] hover:underline"
              >
                Informazioni Pratiche
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ view: 'practical' });
                  window.setTimeout(() => {
                    document
                      .getElementById('archivio-fotografico')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }, 120);
                }}
                className="hover:text-[#8B1E2B] hover:underline"
              >
                Crediti fotografici
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#DFD8CB] py-4 px-4 sm:px-6 xl:px-10 text-xs text-[#5C554E] w-full max-w-[1920px] mx-auto flex flex-wrap items-center justify-between gap-2">
        <span>Mivoka · Guida della Polonia offline in lingua italiana</span>
        <span>Orari, tariffe e accessi sono soggetti a variazioni: verificare sui siti ufficiali.</span>
      </div>
    </footer>
  );
}
