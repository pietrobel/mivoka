/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Building2,
  Home,
  Library,
  Map as MapIcon,
  RotateCw,
  X,
} from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SidebarNav } from './components/SidebarNav';
import { SearchModal } from './components/SearchModal';
import { OfflineIndicator } from './components/PWAInstallButton';
import { UpdateStatusToast } from './components/PWAUpdateButton';
import { useTripStorage } from './hooks/useTripStorage';
import { readUrlRequestedCountry, useGuide } from './state/guideStore';
import { ViewRoute } from './types/guide';
import { GuideLibraryView } from './views/GuideLibraryView';
import { HomeView } from './views/HomeView';
import { ExploreView } from './views/ExploreView';
import { MapHubView } from './views/MapHubView';
import {
  VoivodeshipDetailView,
  VoivodeshipsIndexView,
} from './views/VoivodeshipsView';
import {
  CitiesIndexView,
  CityDetailView,
  PlaceDetailView,
} from './views/CitiesAndPlacesView';
import { CultureView, NatureView, UnescoView } from './views/ThematicViews';
import { ItinerariesView } from './views/ItinerariesView';
import { FavoritesView, MyTripView } from './views/PersonalViews';
import { PracticalInfoView } from './views/PracticalInfoView';

export default function App() {
  const {
    activeCountryId,
    activePack,
    initializing,
    busyCountryId,
    progressMessage,
    clearUrlCountry,
  } = useGuide();
  const [route, setRoute] = useState<ViewRoute>(() =>
    readUrlRequestedCountry() ? { view: 'home' } : { view: 'library' }
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [orientationDismissed, setOrientationDismissed] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);
  const prevCountryRef = useRef(activeCountryId);

  useEffect(() => {
    if (prevCountryRef.current !== activeCountryId) {
      prevCountryRef.current = activeCountryId;
      setSearchOpen(false);
      setRoute((prev) => (prev.view === 'library' ? prev : { view: 'home' }));
    }
  }, [activeCountryId]);

  useEffect(() => {
    const checkOrientation = () => {
      const narrow = window.matchMedia('(max-width: 47.9375rem)').matches;
      const portrait = window.innerHeight > window.innerWidth;
      setIsMobilePortrait(narrow && portrait);
      if (!portrait) {
        setOrientationDismissed(false);
      }
    };
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const {
    favorites,
    history,
    days,
    totalTripItems,
    isFavorite,
    toggleFavorite,
    recordHistory,
    addToTrip,
    removeFromTrip,
    moveTripItem,
    moveItemToDay,
    updateItemNote,
    addDay,
    removeDay,
    renameDay,
    loadItineraryIntoTrip,
    clearHistory,
  } = useTripStorage(activeCountryId);

  const navigate = useCallback(
    (nextRoute: ViewRoute) => {
      setRoute(nextRoute);
      if (nextRoute.view === 'library') {
        clearUrlCountry();
      }
      if (nextRoute.view === 'voivodeship') {
        recordHistory('voivodeship', nextRoute.voivodeshipId);
      } else if (nextRoute.view === 'city') {
        recordHistory('city', nextRoute.cityId);
      } else if (nextRoute.view === 'place') {
        recordHistory('place', nextRoute.placeId);
      }
      mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [clearUrlCountry, recordHistory]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (!activePack) return;
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, activePack]);

  const renderMainContent = () => {
    if (initializing) {
      return (
        <div className="bg-white border border-[#E2DBD0] rounded-sm p-8 text-center space-y-2">
          <p className="font-editorial text-xl font-semibold text-[#1C1917]">
            Apertura archivio Mivoka…
          </p>
          <p className="text-xs sm:text-sm text-[#5C554E]">
            {busyCountryId && progressMessage
              ? progressMessage
              : 'Verifica delle guide salvate in memoria locale.'}
          </p>
        </div>
      );
    }

    if (route.view === 'library' || !activePack) {
      return <GuideLibraryView onNavigate={navigate} />;
    }

    switch (route.view) {
      case 'home':
        return <HomeView onNavigate={navigate} personalTripDays={days} />;

      case 'explore':
        return <ExploreView onNavigate={navigate} />;

      case 'map':
        return (
          <MapHubView
            onNavigate={navigate}
            highlightVoivodeshipId={route.highlightVoivodeshipId}
            highlightItineraryId={route.highlightItineraryId}
            personalTripDays={days}
            onAddToTrip={addToTrip}
          />
        );

      case 'cities':
        return (
          <CitiesIndexView
            initialVoivodeshipId={route.initialVoivodeshipId}
            onNavigate={navigate}
          />
        );

      case 'city':
        return (
          <CityDetailView
            cityId={route.cityId}
            initialTab={route.initialTab}
            readerPage={route.readerPage}
            readerPlaceId={route.readerPlaceId}
            onNavigate={navigate}
            isFavorite={isFavorite('city', route.cityId)}
            onToggleFavorite={() => toggleFavorite('city', route.cityId)}
            tripDays={days}
            onAddToTrip={addToTrip}
          />
        );

      case 'place':
        return (
          <PlaceDetailView
            placeId={route.placeId}
            returnToReader={route.returnToReader}
            onNavigate={navigate}
            isFavorite={isFavorite('place', route.placeId)}
            onToggleFavorite={() => toggleFavorite('place', route.placeId)}
            tripDays={days}
            onAddToTrip={addToTrip}
          />
        );

      case 'voivodeships':
        return <VoivodeshipsIndexView onNavigate={navigate} />;

      case 'voivodeship':
        return (
          <VoivodeshipDetailView
            voivodeshipId={route.voivodeshipId}
            onNavigate={navigate}
            isFavorite={isFavorite('voivodeship', route.voivodeshipId)}
            onToggleFavorite={() =>
              toggleFavorite('voivodeship', route.voivodeshipId)
            }
          />
        );

      case 'unesco':
        return (
          <UnescoView
            initialSiteId={route.siteId}
            onNavigate={navigate}
          />
        );

      case 'nature':
        return (
          <NatureView
            initialVoivodeshipId={route.voivodeshipId}
            initialPlaceId={route.placeId}
            onNavigate={navigate}
          />
        );

      case 'culture':
        return (
          <CultureView
            initialEssayId={route.essayId}
            onNavigate={navigate}
          />
        );

      case 'itineraries':
        return (
          <ItinerariesView
            initialItineraryId={route.itineraryId}
            onNavigate={navigate}
            onImportItinerary={loadItineraryIntoTrip}
          />
        );

      case 'my-trip':
        return (
          <MyTripView
            days={days}
            onNavigate={navigate}
            onAddDay={addDay}
            onRemoveDay={removeDay}
            onRenameDay={renameDay}
            onAddToTrip={addToTrip}
            onRemoveFromTrip={removeFromTrip}
            onMoveItem={moveTripItem}
            onMoveItemToDay={moveItemToDay}
            onUpdateNote={updateItemNote}
          />
        );

      case 'favorites':
        return (
          <FavoritesView
            favorites={favorites}
            history={history}
            days={days}
            onNavigate={navigate}
            onToggleFavorite={toggleFavorite}
            onAddToTrip={addToTrip}
            onClearHistory={clearHistory}
          />
        );

      case 'practical':
        return <PracticalInfoView />;
    }
  };

  const showingLibrary = !initializing && (route.view === 'library' || !activePack);

  return (
    <div className="mivoka-viewport-shell print:h-auto print:overflow-visible flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        favoritesCount={favorites.length}
        tripCount={totalTripItems}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {isMobilePortrait && !orientationDismissed && activePack && !showingLibrary && (
        <div
          role="status"
          className="no-print shrink-0 bg-[#1C1917] text-[#FAF8F4] border-b border-[#3D3631] px-[1rem] py-[0.5rem] text-[0.75rem] flex items-center justify-between gap-[0.75rem]"
        >
          <div className="flex items-center gap-[0.625rem]">
            <RotateCw className="w-[1rem] h-[1rem] text-[#E6CE91] shrink-0" aria-hidden="true" />
            <span>
              <strong>Consiglio di lettura:</strong> per la vista a due pagine affiancate, ruota il telefono in orizzontale.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOrientationDismissed(true)}
            className="touch-target inline-flex items-center justify-center gap-[0.25rem] px-[0.5rem] rounded-sm bg-[#2D2723] hover:bg-[#3E3731] text-[#FAF8F4] shrink-0 cursor-pointer"
            aria-label="Chiudi avviso rotazione"
          >
            <X className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="flex-1 min-h-0 w-full max-w-[120rem] mx-auto px-[0.75rem] sm:px-[1.5rem] xl:px-[2rem] py-[0.75rem] lg:py-[0.875rem] pb-[4.75rem] sm:pb-[1rem] lg:flex lg:items-stretch lg:gap-[1.25rem] print:block print:h-auto print:overflow-visible print:p-0">
        {!showingLibrary && <SidebarNav currentRoute={route} onNavigate={navigate} />}
        <main
          ref={mainRef}
          className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto"
        >
          {renderMainContent()}
        </main>
      </div>

      <Footer onNavigate={navigate} />

      {/* Barra inferiore compatta per smartphone */}
      <nav
        aria-label="Navigazione rapida mobile"
        className={`no-print sm:hidden fixed bottom-0 inset-x-0 z-30 safe-area-bottom bg-[#FAF8F4]/95 backdrop-blur-sm border-t border-[#D8D0C3] grid ${
          activePack ? 'grid-cols-5' : 'grid-cols-1'
        }`}
      >
        {(activePack
          ? [
              {
                label: 'Guide',
                route: { view: 'library' } as ViewRoute,
                icon: Library,
                active: route.view === 'library',
              },
              {
                label: 'Home',
                route: { view: 'home' } as ViewRoute,
                icon: Home,
                active: route.view === 'home',
              },
              {
                label: 'Mappa',
                route: { view: 'map' } as ViewRoute,
                icon: MapIcon,
                active: route.view === 'map',
              },
              {
                label: 'Città',
                route: { view: 'cities' } as ViewRoute,
                icon: Building2,
                active: route.view === 'cities' || route.view === 'city' || route.view === 'place',
              },
              {
                label: totalTripItems > 0 ? `Viaggio (${totalTripItems})` : 'Viaggio',
                route: { view: 'my-trip' } as ViewRoute,
                icon: Briefcase,
                active: route.view === 'my-trip',
              },
            ]
          : [
              {
                label: 'Libreria Guide (Polonia · Germania)',
                route: { view: 'library' } as ViewRoute,
                icon: Library,
                active: true,
              },
            ]
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.route)}
              className={`touch-target flex flex-col items-center justify-center gap-[0.125rem] py-[0.375rem] px-[0.25rem] text-[0.6875rem] font-medium cursor-pointer ${
                item.active ? 'text-[#8B1E2B] font-semibold bg-[#F2EEE6]/70' : 'text-[#433E39]'
              }`}
            >
              <Icon className="w-[1.125rem] h-[1.125rem]" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {activePack && (
        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
        />
      )}

      <OfflineIndicator />
      <UpdateStatusToast />
    </div>
  );
}
