/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCw, X } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SidebarNav } from './components/SidebarNav';
import { SearchModal } from './components/SearchModal';
import { useTripStorage } from './hooks/useTripStorage';
import { ViewRoute } from './types/guide';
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
  const [route, setRoute] = useState<ViewRoute>({ view: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [orientationDismissed, setOrientationDismissed] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const checkOrientation = () => {
      const narrow = window.matchMedia('(max-width: 767px)').matches;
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
  } = useTripStorage();

  const navigate = useCallback(
    (nextRoute: ViewRoute) => {
      setRoute(nextRoute);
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
    [recordHistory]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const renderMainContent = () => {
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
        return <UnescoView onNavigate={navigate} />;

      case 'nature':
        return <NatureView onNavigate={navigate} />;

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

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden print:h-auto print:overflow-visible flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        favoritesCount={favorites.length}
        tripCount={totalTripItems}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {isMobilePortrait && !orientationDismissed && (
        <div
          role="status"
          className="no-print shrink-0 bg-[#1C1917] text-[#FAF8F4] border-b border-[#3D3631] px-4 py-2 text-xs flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <RotateCw className="w-4 h-4 text-[#E6CE91] shrink-0" aria-hidden="true" />
            <span>
              <strong>Consiglio di lettura:</strong> per visualizzare al meglio l’interfaccia 16:9 senza scorrimento, ruota il telefono in orizzontale.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOrientationDismissed(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#2D2723] hover:bg-[#3E3731] text-[#FAF8F4] shrink-0 cursor-pointer"
            aria-label="Chiudi avviso rotazione"
          >
            <span className="hidden sm:inline">Continua in verticale</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="flex-1 min-h-0 w-full max-w-[1920px] mx-auto px-4 sm:px-6 xl:px-8 py-4 lg:py-3.5 lg:flex lg:items-stretch lg:gap-5 print:block print:h-auto print:overflow-visible print:p-0">
        <SidebarNav currentRoute={route} onNavigate={navigate} />
        <main
          ref={mainRef}
          className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto mivoka-scroll print:overflow-visible print:h-auto"
        >
          {renderMainContent()}
        </main>
      </div>

      <Footer onNavigate={navigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
