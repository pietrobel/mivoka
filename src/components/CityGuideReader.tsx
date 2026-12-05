import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  LocateFixed,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Printer,
  Sparkles,
  Tag,
  X,
  ZoomIn,
} from 'lucide-react';
import { City, PhotoAsset, Place, Voivodeship } from '../types/guide';
import {
  CategoryMetadata,
  PLACE_TYPE_LABELS,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from './EditorialBadges';
import { IOS_FULLSCREEN_HINT, useFullscreen } from '../hooks/useFullscreen';
import { resolveEntityMedia } from '../data/photos';
import { LeafletCityMap } from './LeafletCityMap';
import { CityTouristMap } from './CityTouristMap';
import {
  BASEMAP_OPTIONS,
  BasemapId,
  readStoredBasemap,
  writeStoredBasemap,
} from '../config/mapConfig';
import { computeShortestWalkingTour } from '../utils/routeOptimizer';
import { PolishNameInline } from './PolishNameBadge';

export interface CityZoneGroup {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  places: Place[];
}

interface CityGuideReaderProps {
  city: City;
  voivodeship?: Voivodeship;
  zones: CityZoneGroup[];
  placeNumberMap: Map<string, number>;
  initialPage?: number;
  initialPlaceId?: string;
  onCloseToCity: () => void;
  onOpenPlace: (placeId: string, pageNumber: number) => void;
}

interface LightboxState {
  title: string;
  photos: PhotoAsset[];
  index: number;
}

const BOOK_EFFECT_STORAGE_KEY = 'mivoka_reader_book_effect';

function getRootFontPx(): number {
  if (typeof window === 'undefined') return 16;
  const parsed = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 16;
}

function readBookEffectPref(): boolean {
  try {
    const raw = window.localStorage.getItem(BOOK_EFFECT_STORAGE_KEY);
    if (raw === '0') return false;
    return true;
  } catch {
    return true;
  }
}

function getPhotoSrc(photo: PhotoAsset): string | null {
  if (photo.localData) return photo.localData;
  if (photo.remoteUrl) return photo.remoteUrl;
  return null;
}

function collectPhotos(
  mainPhoto: PhotoAsset | undefined,
  galleryPhotos: PhotoAsset[],
  failedIds: Record<string, boolean>
): PhotoAsset[] {
  const list: PhotoAsset[] = [];
  const pushIfValid = (photo?: PhotoAsset) => {
    if (!photo) return;
    if (failedIds[photo.imageId]) return;
    if (!getPhotoSrc(photo)) return;
    if (!list.some((item) => item.imageId === photo.imageId)) {
      list.push(photo);
    }
  };
  pushIfValid(mainPhoto);
  galleryPhotos.forEach(pushIfValid);
  return list;
}

export function CityGuideReader({
  city,
  voivodeship,
  zones,
  placeNumberMap,
  initialPage,
  initialPlaceId,
  onCloseToCity,
  onOpenPlace,
}: CityGuideReaderProps) {
  const readerShellRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const mapControlsRef = useRef<{
    zoomIn: () => void;
    zoomOut: () => void;
    fitBounds: () => void;
  } | null>(null);

  const {
    isFullscreen,
    fallbackHintVisible,
    toggleFullscreen,
    dismissHint,
  } = useFullscreen(readerShellRef);

  const [bookEffect, setBookEffect] = useState<boolean>(() => readBookEffectPref());
  const [indexOpen, setIndexOpen] = useState(false);
  const [highlightedPlaceId, setHighlightedPlaceId] = useState<string | null>(
    initialPlaceId || null
  );

  const [pageIndex, setPageIndex] = useState<number>(() =>
    Math.max(0, (initialPage || 1) - 1)
  );
  const [totalPages, setTotalPages] = useState<number>(1);
  const [placePageMap, setPlacePageMap] = useState<Map<string, number>>(() => new Map());
  const [viewportTick, setViewportTick] = useState<number>(0);
  const [viewportHeightPx, setViewportHeightPx] = useState<number>(540);

  // Stato mappa interattiva e immagini
  const [basemapId, setBasemapId] = useState<BasemapId>(() => readStoredBasemap());
  const [effectiveBasemapId, setEffectiveBasemapId] = useState<BasemapId>(() =>
    readStoredBasemap()
  );
  const [mapSelectedPlaceId, setMapSelectedPlaceId] = useState<string | null>(
    initialPlaceId || null
  );
  const [mapFitTrigger, setMapFitTrigger] = useState<number>(0);
  const [mapShowLabels, setMapShowLabels] = useState<boolean>(false);
  const [mapTilesOffline, setMapTilesOffline] = useState<boolean>(false);
  const [expandedMapOpen, setExpandedMapOpen] = useState<boolean>(false);
  const [failedPhotoIds, setFailedPhotoIds] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  // Conservazione posizione di lettura (primo paragrafo/elemento visibile)
  const activeAnchorIdRef = useRef<string | null>(
    initialPlaceId ? `place-${initialPlaceId}` : `city-title-${city.id}`
  );
  const skipNextAnchorCaptureRef = useRef<boolean>(Boolean(initialPlaceId));
  const lastStepWidthRef = useRef<number>(800);
  const lastViewportWidthRef = useRef<number>(800);

  // Elenco ordinato dei luoghi della città per mappa interattiva e itinerario
  const orderedCityPlaces = useMemo(() => {
    const seen = new Set<string>();
    const list: Place[] = [];
    for (const z of zones) {
      for (const p of z.places) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          list.push(p);
        }
      }
    }
    return list;
  }, [zones]);

  const inlineRoute = useMemo(() => {
    const mustSee = orderedCityPlaces.filter((p) => p.stars === 2);
    const pool = mustSee.length >= 2 ? mustSee : orderedCityPlaces.slice(0, 8);
    if (pool.length < 2) return null;
    return computeShortestWalkingTour(pool, { lat: city.lat, lon: city.lon });
  }, [city.lat, city.lon, orderedCityPlaces]);

  // Deduplicazione globale delle foto: nessuna immagine viene ripetuta nella modalità lettura
  const { cityLeadPhoto, cityAllPhotos, placeInlinePhotoById, placeAllPhotosById } =
    useMemo(() => {
      const usedIds = new Set<string>();
      const usedSrcs = new Set<string>();

      const registerIfUnused = (photo?: PhotoAsset): PhotoAsset | null => {
        if (!photo) return null;
        const src = getPhotoSrc(photo);
        if (!src || failedPhotoIds[photo.imageId]) return null;
        if (usedIds.has(photo.imageId) || usedSrcs.has(src)) return null;
        usedIds.add(photo.imageId);
        usedSrcs.add(src);
        return photo;
      };

      const cityMedia = resolveEntityMedia('city', city.id, city);
      const validCityPhotos = collectPhotos(
        cityMedia.mainPhoto,
        cityMedia.galleryPhotos,
        failedPhotoIds
      );
      const leadCityPhoto = registerIfUnused(validCityPhotos[0]);

      const inlineByPlace = new Map<string, PhotoAsset>();
      const allByPlace = new Map<string, PhotoAsset[]>();

      for (const p of orderedCityPlaces) {
        const media = resolveEntityMedia('place', p.id, p);
        const validPlacePhotos = collectPhotos(
          media.mainPhoto,
          media.galleryPhotos,
          failedPhotoIds
        );
        if (validPlacePhotos.length > 0) {
          allByPlace.set(p.id, validPlacePhotos);
          for (const candidate of validPlacePhotos) {
            const uniquePhoto = registerIfUnused(candidate);
            if (uniquePhoto) {
              inlineByPlace.set(p.id, uniquePhoto);
              break;
            }
          }
        }
      }

      return {
        cityLeadPhoto: leadCityPhoto,
        cityAllPhotos: validCityPhotos,
        placeInlinePhotoById: inlineByPlace,
        placeAllPhotosById: allByPlace,
      };
    }, [city, failedPhotoIds, orderedCityPlaces]);

  // Dimensione fissa leggibile per la mappa (20rem = 320px), oppure piena altezza colonna su schermi bassi
  const fixedMapCanvasPx = Math.round(20 * getRootFontPx());
  const isCompactMapViewport =
    viewportHeightPx > 0 && viewportHeightPx < fixedMapCanvasPx + 56;
  const mapHeightPx = isCompactMapViewport
    ? Math.max(180, viewportHeightPx - 46)
    : fixedMapCanvasPx;
  const photoHeightPx = Math.min(
    Math.round(10 * getRootFontPx()),
    Math.max(128, viewportHeightPx - 76)
  );

  useEffect(() => {
    setMapFitTrigger((n) => n + 1);
  }, [mapHeightPx, city.id]);

  // Ripristina ancora iniziale al cambio città o parametri di ritorno
  useEffect(() => {
    const startPage = Math.max(0, (initialPage || 1) - 1);
    setPageIndex(startPage);
    setHighlightedPlaceId(initialPlaceId || null);
    setMapSelectedPlaceId(initialPlaceId || null);
    setMapTilesOffline(false);
    setExpandedMapOpen(false);
    setLightbox(null);
    activeAnchorIdRef.current = initialPlaceId
      ? `place-${initialPlaceId}`
      : startPage === 0
      ? `city-title-${city.id}`
      : null;
    skipNextAnchorCaptureRef.current = Boolean(initialPlaceId);
    setViewportTick((t) => t + 1);
  }, [city.id, initialPage, initialPlaceId]);

  // Ricalcolo automatico su ridimensionamento finestra, rotazione e zoom del browser
  useEffect(() => {
    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setViewportTick((t) => t + 1);
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined' && viewportRef.current
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (ro && viewportRef.current) {
      ro.observe(viewportRef.current);
    }

    window.addEventListener('resize', scheduleMeasure);
    window.addEventListener('orientationchange', scheduleMeasure);
    window.visualViewport?.addEventListener('resize', scheduleMeasure);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('orientationchange', scheduleMeasure);
      window.visualViewport?.removeEventListener('resize', scheduleMeasure);
    };
  }, []);

  // Misurazione colonne CSS reali e calcolo pagine senza interruzioni forzate tra paragrafi
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;
    if (viewport.scrollTop !== 0) viewport.scrollTop = 0;

    const viewportRect = viewport.getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();
    const viewportW = viewportRect.width;
    const viewportH = viewportRect.height;
    if (viewportW <= 0 || viewportH <= 0) return;

    const roundedH = Math.round(viewportH);
    setViewportHeightPx((prevH) => (Math.abs(roundedH - prevH) > 4 ? roundedH : prevH));

    const computed = getComputedStyle(track);
    const colGapPx = parseFloat(computed.columnGap) || 24;
    const pageStep = viewportW + colGapPx;

    lastStepWidthRef.current = pageStep;
    lastViewportWidthRef.current = viewportW;

    const anchorEls = track.querySelectorAll<HTMLElement>('[data-anchor-id]');
    const newAnchorPageMap = new Map<string, number>();
    const newPlacePageMap = new Map<string, number>();
    let maxPageIdx = 0;

    anchorEls.forEach((el) => {
      const anchorId = el.getAttribute('data-anchor-id');
      const placeId = el.getAttribute('data-place-id');
      const rects = el.getClientRects();
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (r.width <= 0.5 || r.height <= 0.5) continue;

        const relLeft = r.left - trackRect.left;
        const pIdx = Math.max(0, Math.floor((relLeft + 4) / pageStep));

        if (pIdx > maxPageIdx) maxPageIdx = pIdx;

        if (anchorId && !newAnchorPageMap.has(anchorId)) {
          newAnchorPageMap.set(anchorId, pIdx);
        }
        if (placeId && !newPlacePageMap.has(placeId)) {
          newPlacePageMap.set(placeId, pIdx + 1);
        }
      }
    });

    const computedTotalPages = Math.max(1, maxPageIdx + 1);
    setTotalPages(computedTotalPages);
    setPlacePageMap(newPlacePageMap);

    setPageIndex((prev) => {
      const anchorId = activeAnchorIdRef.current;
      if (anchorId && newAnchorPageMap.has(anchorId)) {
        const target = newAnchorPageMap.get(anchorId)!;
        return Math.min(Math.max(0, target), computedTotalPages - 1);
      }
      return Math.min(Math.max(0, prev), computedTotalPages - 1);
    });
  }, [city.id, zones, viewportTick, mapHeightPx, photoHeightPx, failedPhotoIds]);

  // Registra il primo paragrafo/elemento visibile della pagina corrente per mantenerlo dopo eventuali ricalcoli
  useEffect(() => {
    if (skipNextAnchorCaptureRef.current) {
      skipNextAnchorCaptureRef.current = false;
      return;
    }

    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const pageStart = pageIndex * lastStepWidthRef.current;
    const pageEnd = pageStart + lastViewportWidthRef.current;
    const trackRect = track.getBoundingClientRect();
    const anchorEls = track.querySelectorAll<HTMLElement>('[data-anchor-id]');

    let bestId: string | null = null;
    let bestSortKey = Infinity;

    anchorEls.forEach((el) => {
      const id = el.getAttribute('data-anchor-id');
      if (!id) return;
      const rects = el.getClientRects();
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (r.width <= 0.5 || r.height <= 0.5) continue;
        const relLeft = r.left - trackRect.left;
        const relTop = r.top - trackRect.top;
        if (relLeft >= pageStart - 4 && relLeft < pageEnd - 4) {
          const colBucket = Math.floor(
            (relLeft - pageStart + 4) / (lastViewportWidthRef.current * 0.45)
          );
          const sortKey = colBucket * 100000 + relTop;
          if (sortKey < bestSortKey) {
            bestSortKey = sortKey;
            bestId = id;
          }
          break;
        }
      }
    });

    if (bestId) {
      activeAnchorIdRef.current = bestId;
    }
  }, [pageIndex, totalPages, placePageMap]);

  const clampedPageIndex = Math.min(Math.max(0, pageIndex), Math.max(0, totalPages - 1));
  const currentPageNumber = clampedPageIndex + 1;
  const progressPercent =
    totalPages > 0 ? Math.min(100, Math.round((currentPageNumber / totalPages) * 100)) : 100;

  const canGoPrev = clampedPageIndex > 0;
  const canGoNext = clampedPageIndex < totalPages - 1;

  const goToPage = useCallback(
    (targetZeroBased: number) => {
      const next = Math.min(Math.max(0, targetZeroBased), Math.max(0, totalPages - 1));
      if (next !== clampedPageIndex) {
        setPageIndex(next);
      }
    },
    [clampedPageIndex, totalPages]
  );

  const handlePrev = useCallback(() => {
    if (canGoPrev) goToPage(clampedPageIndex - 1);
  }, [canGoPrev, clampedPageIndex, goToPage]);

  const handleNext = useCallback(() => {
    if (canGoNext) goToPage(clampedPageIndex + 1);
  }, [canGoNext, clampedPageIndex, goToPage]);

  const handleJumpToPlace = useCallback(
    (placeId: string) => {
      const targetPageNum = placePageMap.get(placeId) ?? 1;
      activeAnchorIdRef.current = `place-${placeId}`;
      skipNextAnchorCaptureRef.current = true;
      setHighlightedPlaceId(placeId);
      setPageIndex(Math.max(0, targetPageNum - 1));
      setIndexOpen(false);
    },
    [placePageMap]
  );

  const handleSelectBasemap = useCallback((id: BasemapId) => {
    setBasemapId(id);
    setEffectiveBasemapId(id);
    setMapTilesOffline(false);
    writeStoredBasemap(id);
  }, []);

  const handleZoomControlsReady = useCallback(
    (controls: { zoomIn: () => void; zoomOut: () => void; fitBounds: () => void }) => {
      mapControlsRef.current = controls;
    },
    []
  );

  const markPhotoFailed = useCallback((imageId: string) => {
    setFailedPhotoIds((prev) => {
      if (prev[imageId]) return prev;
      return { ...prev, [imageId]: true };
    });
  }, []);

  const toggleBookEffect = () => {
    setBookEffect((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(BOOK_EFFECT_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Ignora errori storage
      }
      return next;
    });
  };

  // Navigazione da tastiera (disabilitata quando è aperto il lightbox o la mappa espansa)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightbox(null);
        } else if (e.key === 'ArrowRight' && lightbox.photos.length > 1) {
          e.preventDefault();
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
          );
        } else if (e.key === 'ArrowLeft' && lightbox.photos.length > 1) {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                }
              : null
          );
        }
        return;
      }

      if (expandedMapOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setExpandedMapOpen(false);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape' && indexOpen) {
        setIndexOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedMapOpen, handleNext, handlePrev, indexOpen, lightbox]);

  // Scorrimento touch tra pagine
  const handleTouchStart = (e: React.TouchEvent) => {
    if (indexOpen || expandedMapOpen || lightbox || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (
      indexOpen ||
      expandedMapOpen ||
      lightbox ||
      !touchStartRef.current ||
      e.changedTouches.length !== 1
    ) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const dt = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;

    const minSwipe = 3 * getRootFontPx();
    if (dt < 750 && Math.abs(dx) > minSwipe && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const exitShellFullscreenThen = useCallback(async (action: () => void) => {
    try {
      const fsEl = document.fullscreenElement;
      if (fsEl && fsEl === readerShellRef.current && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignora errori uscita fullscreen
    }
    action();
  }, []);

  const totalCityPlaces = orderedCityPlaces.length;

  return (
    <div
      ref={readerShellRef}
      role="region"
      aria-label={`Lettore guida di ${city.nameIt}`}
      className="no-print fixed inset-0 z-50 mivoka-reader-shell bg-[#EFE9DF] text-[#1C1917] flex flex-col"
    >
      {/* Barra superiore del lettore */}
      <header className="reader-compact-bar shrink-0 bg-[#FAF8F4] border-b border-[#D8D0C3] px-[0.625rem] sm:px-[1.125rem] py-[0.375rem] flex flex-wrap items-center justify-between gap-[0.375rem]">
        <div className="flex items-center gap-[0.5rem] min-w-0">
          <button
            type="button"
            onClick={() => exitShellFullscreenThen(onCloseToCity)}
            className="touch-target reader-compact-btn inline-flex items-center gap-[0.375rem] px-[0.6875rem] py-[0.375rem] text-[0.8125rem] font-semibold bg-white border border-[#D8D0C3] hover:border-[#8B1E2B] text-[#1C1917] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-[1rem] h-[1rem] text-[#8B1E2B]" aria-hidden="true" />
            <span>Torna alla città</span>
          </button>

          <div className="min-w-0 hidden sm:block">
            <div className="flex items-baseline gap-[0.5rem] truncate">
              <BookOpen className="w-[0.9375rem] h-[0.9375rem] text-[#8B1E2B] shrink-0 self-center" aria-hidden="true" />
              <h1 className="text-[1rem] font-bold text-[#1C1917] truncate">
                {city.nameIt} — Guida
              </h1>
              <span className="text-[0.75rem] text-[#5C554E] truncate">
                ({totalCityPlaces} luoghi)
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[0.375rem] sm:gap-[0.5rem]">
          <button
            type="button"
            onClick={() => setIndexOpen((v) => !v)}
            aria-expanded={indexOpen}
            className={`touch-target reader-compact-btn inline-flex items-center gap-[0.375rem] px-[0.6875rem] py-[0.375rem] text-[0.8125rem] font-semibold rounded-sm border transition-colors cursor-pointer ${
              indexOpen
                ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#F2EEE6]'
            }`}
          >
            <List className="w-[1rem] h-[1rem]" aria-hidden="true" />
            <span>Indice ({totalCityPlaces})</span>
          </button>

          <button
            type="button"
            onClick={toggleBookEffect}
            aria-pressed={bookEffect}
            title="Attiva o disattiva animazione di cambio pagina"
            className={`touch-target reader-compact-btn hidden md:inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.375rem] text-[0.75rem] font-medium rounded-sm border transition-colors cursor-pointer ${
              bookEffect
                ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                : 'bg-white border-[#D8D0C3] text-[#433E39] hover:bg-[#F2EEE6]'
            }`}
          >
            <Sparkles className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
            <span>Effetto libro: {bookEffect ? 'Sì' : 'No'}</span>
          </button>

          <button
            type="button"
            onClick={() => exitShellFullscreenThen(() => window.print())}
            aria-label="Stampa o salva in PDF"
            title="Stampa / Salva PDF"
            className="touch-target reader-compact-btn inline-flex items-center justify-center gap-[0.375rem] px-[0.6875rem] py-[0.375rem] text-[0.8125rem] font-medium bg-white border border-[#D8D0C3] hover:bg-[#F2EEE6] text-[#1C1917] rounded-sm transition-colors cursor-pointer"
          >
            <Printer className="w-[1rem] h-[1rem]" aria-hidden="true" />
            <span className="hidden lg:inline">Stampa / Salva PDF</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Esci da schermo intero' : 'Schermo intero'}
            title={isFullscreen ? 'Esci da schermo intero' : 'Schermo intero'}
            className="touch-target reader-compact-btn inline-flex items-center justify-center gap-[0.375rem] px-[0.6875rem] py-[0.375rem] text-[0.8125rem] font-medium bg-white border border-[#D8D0C3] hover:bg-[#F2EEE6] text-[#1C1917] rounded-sm transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-[1rem] h-[1rem]" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-[1rem] h-[1rem]" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">
              {isFullscreen ? 'Esci' : 'Schermo intero'}
            </span>
          </button>
        </div>
      </header>

      {/* Avviso discreto schermo intero per browser non supportati */}
      {fallbackHintVisible && (
        <div
          role="status"
          className="shrink-0 bg-[#1C1917] text-[#FAF8F4] border-b border-[#3D3631] px-[1rem] py-[0.375rem] text-[0.75rem] flex items-center justify-between gap-[0.75rem]"
        >
          <span>{IOS_FULLSCREEN_HINT}</span>
          <button
            type="button"
            onClick={dismissHint}
            className="touch-target reader-compact-btn inline-flex items-center justify-center px-[0.5rem] text-[#FAF8F4] hover:bg-[#2D2723] rounded-sm cursor-pointer"
            aria-label="Chiudi avviso schermo intero"
          >
            <X className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Area centrale del lettore: flusso continuo con mappa interattiva e immagini */}
      <div className="relative flex-1 min-h-0 flex overflow-hidden">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 min-w-0 h-full px-[0.375rem] md:px-[3.5rem] py-[0.375rem] sm:py-[0.5rem] flex items-center justify-center overflow-hidden"
        >
          {/* Freccia sinistra laterale */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Pagina precedente"
            className={`touch-target hidden md:inline-flex items-center justify-center absolute left-[0.5rem] top-1/2 -translate-y-1/2 z-10 w-[2.625rem] h-[3.25rem] rounded-sm border shadow-sm transition-colors ${
              canGoPrev
                ? 'bg-white/95 border-[#D8D0C3] text-[#1C1917] hover:border-[#8B1E2B] hover:text-[#8B1E2B] cursor-pointer'
                : 'bg-white/40 border-[#E2DBD0] text-[#B8AFA3] cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-[1.375rem] h-[1.375rem]" aria-hidden="true" />
          </button>

          {/* Foglio guida Touring: 100% area visibile, zero scrollbar */}
          <section
            aria-label={`Pagina ${currentPageNumber} di ${totalPages}`}
            className="w-full max-w-[78rem] h-full mx-auto bg-[#FFFEFB] border border-[#D8D0C3] rounded-sm shadow-sm flex flex-col overflow-hidden"
          >
            {/* Testatina corrente */}
            <div className="shrink-0 border-b border-[#EFEAE0] px-[0.75rem] sm:px-[1.125rem] py-[0.3125rem] flex items-center justify-between gap-[0.5rem] text-[0.6875rem] text-[#5C554E] bg-[#FAF8F4]">
              <span className="font-semibold uppercase tracking-wider text-[#8B1E2B] truncate">
                {city.nameIt}
              </span>
              <span className="tabular-nums font-medium shrink-0">
                {currentPageNumber} / {totalPages}
              </span>
            </div>

            {/* Finestra di ritaglio fissa (overflow: hidden, nessuna scrollbar) */}
            <div className="flex-1 min-h-0 relative overflow-hidden">
              <div className="absolute inset-y-[0.5rem] inset-x-[0.75rem] sm:inset-y-[0.625rem] sm:inset-x-[1.125rem] overflow-hidden">
                <div
                  ref={viewportRef}
                  onScroll={(e) => {
                    if (e.currentTarget.scrollLeft !== 0) e.currentTarget.scrollLeft = 0;
                    if (e.currentTarget.scrollTop !== 0) e.currentTarget.scrollTop = 0;
                  }}
                  className="reader-page-viewport"
                >
                  {/* Contenitore multicolonna traslato orizzontalmente */}
                  <div
                    ref={trackRef}
                    className={`reader-columns-track ${
                      bookEffect ? 'has-book-transition' : ''
                    }`}
                    style={{
                      transform: `translateX(calc(-${clampedPageIndex} * (100% + var(--reader-col-gap))))`,
                    }}
                  >
                    {/* Titolo località */}
                    <header
                      data-anchor-id={`city-title-${city.id}`}
                      className="reader-heading border-b-[0.125rem] border-[#8B1E2B] pb-[0.25rem] mb-[0.375rem]"
                    >
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-widest text-[#8B1E2B] leading-tight">
                        {voivodeship ? `${voivodeship.nameIt} · ` : ''}
                        {city.recommendedDuration}
                      </p>
                      <h2 className="text-[1.375rem] sm:text-[1.5rem] font-bold tracking-tight text-[#1C1917] leading-tight flex flex-wrap items-baseline gap-x-[0.4375rem]">
                        <span>{city.nameIt}</span>
                        <PolishNameInline
                          namePl={city.namePl}
                          nameIt={city.nameIt}
                          size="sm"
                          textClassName="font-editorial italic font-normal text-[0.875rem] text-[#5C554E]"
                        />
                      </h2>
                    </header>

                    {/* Mappa interattiva subito dopo il nome della località (se presente) */}
                    {orderedCityPlaces.length > 0 && (
                      <div
                        data-anchor-id={`city-map-${city.id}`}
                        onTouchStart={(e) => e.stopPropagation()}
                        onTouchMove={(e) => e.stopPropagation()}
                        onTouchEnd={(e) => e.stopPropagation()}
                        onPointerDown={(e) => e.stopPropagation()}
                        className="reader-media-block border border-[#D8D0C3] rounded-sm bg-[#F5F1E8] overflow-hidden mb-[0.4375rem]"
                      >
                        <div className="bg-[#FAF8F4] border-b border-[#E2DBD0] px-[0.5rem] py-[0.25rem] flex flex-wrap items-center justify-between gap-[0.25rem] text-[0.6875rem]">
                          <span className="inline-flex items-center gap-[0.25rem] font-semibold text-[#1C1917]">
                            <MapIcon className="w-[0.8125rem] h-[0.8125rem] text-[#8B1E2B]" aria-hidden="true" />
                            <span>Mappa di {city.nameIt} ({orderedCityPlaces.length})</span>
                          </span>

                          <div className="flex items-center gap-[0.25rem]">
                            <select
                              aria-label="Sfondo mappa lettore"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              value={effectiveBasemapId}
                              onChange={(e) => handleSelectBasemap(e.target.value as BasemapId)}
                              className="bg-white border border-[#D8D0C3] rounded-sm px-[0.25rem] py-[0.125rem] text-[0.6875rem] text-[#1C1917] cursor-pointer"
                            >
                              {BASEMAP_OPTIONS.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>

                            <button
                              type="button"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              onClick={() => setMapShowLabels((v) => !v)}
                              aria-pressed={mapShowLabels}
                              aria-label="Mostra nomi sulla mappa"
                              title="Mostra/nascondi nomi luoghi"
                              className={`inline-flex items-center gap-[0.1875rem] px-[0.375rem] py-[0.125rem] border rounded-sm cursor-pointer ${
                                mapShowLabels
                                  ? 'bg-[#1C1917] border-[#1C1917] text-white'
                                  : 'bg-white border-[#D8D0C3] text-[#1C1917] hover:bg-[#EFEAE0]'
                              }`}
                            >
                              <Tag className="w-[0.6875rem] h-[0.6875rem]" aria-hidden="true" />
                              <span className="hidden sm:inline">Nomi</span>
                            </button>
                            <button
                              type="button"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              onClick={() => mapControlsRef.current?.zoomIn()}
                              aria-label="Ingrandisci mappa"
                              title="Ingrandisci (+)"
                              className="px-[0.3125rem] py-[0.125rem] bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Plus className="w-[0.75rem] h-[0.75rem]" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              onClick={() => mapControlsRef.current?.zoomOut()}
                              aria-label="Rimpicciolisci mappa"
                              title="Rimpicciolisci (-)"
                              className="px-[0.3125rem] py-[0.125rem] bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Minus className="w-[0.75rem] h-[0.75rem]" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              onClick={() => {
                                mapControlsRef.current?.fitBounds();
                                setMapFitTrigger((n) => n + 1);
                              }}
                              aria-label="Centra mappa"
                              title="Centra tutte le tappe"
                              className="px-[0.3125rem] py-[0.125rem] bg-white border border-[#D8D0C3] rounded-sm text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <LocateFixed className="w-[0.75rem] h-[0.75rem]" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              tabIndex={currentPageNumber === 1 ? 0 : -1}
                              onClick={() => setExpandedMapOpen(true)}
                              aria-label="Apri mappa a tutto schermo"
                              title="Apri mappa a tutto schermo"
                              className="inline-flex items-center gap-[0.1875rem] px-[0.375rem] py-[0.125rem] bg-[#8B1E2B] text-white rounded-sm font-semibold hover:bg-[#6D1520] cursor-pointer"
                            >
                              <Maximize2 className="w-[0.6875rem] h-[0.6875rem]" aria-hidden="true" />
                              <span>Tutto schermo</span>
                            </button>
                          </div>
                        </div>

                        <div
                          className="relative w-full overflow-hidden"
                          style={{ height: `${mapHeightPx}px` }}
                        >
                          {!mapTilesOffline ? (
                            <LeafletCityMap
                              city={city}
                              places={orderedCityPlaces}
                              scopedPlaces={orderedCityPlaces}
                              placeNumbers={placeNumberMap}
                              selectedPlaceId={mapSelectedPlaceId}
                              activeRoute={inlineRoute}
                              basemapId={basemapId}
                              showLabels={mapShowLabels}
                              isFullscreen={false}
                              fitViewport={false}
                              fitParent
                              fitTrigger={mapFitTrigger}
                              flyToPlaceId={null}
                              compact
                              onSelectPlace={(id) => setMapSelectedPlaceId(id)}
                              onOpenPlace={(pid) =>
                                exitShellFullscreenThen(() => onOpenPlace(pid, currentPageNumber))
                              }
                              onTilesOffline={() => setMapTilesOffline(true)}
                              onEffectiveBasemapChange={setEffectiveBasemapId}
                              onZoomControlsReady={handleZoomControlsReady}
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-[0.75rem] text-center bg-[#F5F1E8] gap-[0.375rem]">
                              <p className="text-[0.75rem] text-[#433E39]">
                                Mappa stradale online non raggiungibile al momento.
                              </p>
                              <button
                                type="button"
                                onClick={() => setExpandedMapOpen(true)}
                                className="px-[0.625rem] py-[0.25rem] text-[0.75rem] font-semibold bg-[#8B1E2B] text-white rounded-sm cursor-pointer"
                              >
                                Apri pianta vettoriale a tutto schermo →
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Paragrafi introduttivi della località: break-inside: auto */}
                    <p
                      data-anchor-id={`city-overview-${city.id}`}
                      className="reader-paragraph font-editorial text-[0.875rem] leading-[1.44] text-[#1C1917] mb-[0.375rem]"
                    >
                      {city.overview}
                    </p>

                    <p
                      data-anchor-id={`city-geo-${city.id}`}
                      className="reader-paragraph font-editorial text-[0.875rem] leading-[1.44] text-[#433E39] mb-[0.4375rem]"
                    >
                      <strong className="font-sans text-[#1C1917]">Posizione geografica:</strong>{' '}
                      {city.geography}
                    </p>

                    {city.historyIntro.map((para, hIdx) => (
                      <p
                        key={`hist-${hIdx}`}
                        data-anchor-id={`city-hist-${city.id}-${hIdx}`}
                        className="reader-paragraph font-editorial text-[0.84375rem] leading-[1.42] text-[#292524] mb-[0.375rem]"
                      >
                        {hIdx === 0 && (
                          <strong className="font-sans text-[#1C1917]">Profilo storico: </strong>
                        )}
                        {para}
                      </p>
                    ))}

                    {city.practicalCity && (
                      <aside
                        data-anchor-id={`city-practical-${city.id}`}
                        className="reader-media-block bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm p-[0.5rem] mb-[0.5rem] space-y-[0.25rem]"
                      >
                        <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B1E2B] border-b border-[#E2DBD0] pb-[0.1875rem]">
                          Guida pratica alla città — {city.nameIt}
                        </p>
                        <p className="font-editorial text-[0.78125rem] leading-[1.38] text-[#292524]">
                          <strong className="font-sans text-[#1C1917]">Come arrivare:</strong>{' '}
                          {city.practicalCity.gettingThere}
                        </p>
                        <p className="font-editorial text-[0.78125rem] leading-[1.38] text-[#292524]">
                          <strong className="font-sans text-[#1C1917]">Trasporti urbani:</strong>{' '}
                          {city.practicalCity.localTransport}
                        </p>
                        <p className="font-editorial text-[0.78125rem] leading-[1.38] text-[#292524]">
                          <strong className="font-sans text-[#1C1917]">Quartieri:</strong>{' '}
                          {city.practicalCity.neighborhoods}
                        </p>
                        <p className="font-editorial text-[0.78125rem] leading-[1.38] text-[#292524]">
                          <strong className="font-sans text-[#1C1917]">Gastronomia:</strong>{' '}
                          {city.practicalCity.gastronomy}
                        </p>
                        <p className="font-editorial text-[0.78125rem] leading-[1.38] text-[#292524]">
                          <strong className="font-sans text-[#1C1917]">Pass e consigli:</strong>{' '}
                          {city.practicalCity.cityCardOrTips}
                        </p>
                      </aside>
                    )}

                    {/* Foto della località se presente e non duplicata */}
                    {cityLeadPhoto && (
                      <figure
                        data-anchor-id={`city-photo-${city.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightbox({
                            title: city.nameIt,
                            photos: cityAllPhotos.length > 0 ? cityAllPhotos : [cityLeadPhoto],
                            index: 0,
                          });
                        }}
                        className="reader-media-block border border-[#E2DBD0] rounded-sm bg-[#FAF8F4] overflow-hidden mb-[0.4375rem] cursor-zoom-in group"
                      >
                        <div
                          className="relative w-full overflow-hidden bg-[#EBE6DF]"
                          style={{ height: `${photoHeightPx}px` }}
                        >
                          <img
                            src={getPhotoSrc(cityLeadPhoto) || ''}
                            alt={cityLeadPhoto.alt || city.nameIt}
                            referrerPolicy="no-referrer"
                            onError={() => markPhotoFailed(cityLeadPhoto.imageId)}
                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                          />
                          <span className="absolute bottom-[0.25rem] right-[0.25rem] inline-flex items-center gap-[0.1875rem] px-[0.375rem] py-[0.125rem] rounded-sm bg-black/65 text-white text-[0.625rem] font-medium">
                            <ZoomIn className="w-[0.6875rem] h-[0.6875rem]" aria-hidden="true" />
                            <span>
                              {cityAllPhotos.length > 1
                                ? `1/${cityAllPhotos.length} foto`
                                : 'Ingrandisci'}
                            </span>
                          </span>
                        </div>
                        <figcaption className="px-[0.4375rem] py-[0.25rem] text-[0.6875rem] text-[#433E39] leading-snug">
                          <strong className="font-sans text-[#1C1917]">{city.nameIt}</strong>
                          {cityLeadPhoto.caption ? ` — ${cityLeadPhoto.caption}` : ''}
                        </figcaption>
                      </figure>
                    )}

                    {/* Zone e luoghi: intestazioni protette, testo spezzabile, foto dopo la descrizione */}
                    {zones.map((zone, zIdx) => (
                      <React.Fragment key={zone.id}>
                        <div
                          data-anchor-id={`zone-hdr-${zone.id}`}
                          className="reader-heading border-b border-[#D6CEC2] pb-[0.125rem] mt-[0.5rem] mb-[0.25rem]"
                        >
                          <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[#8B1E2B] leading-tight">
                            Zona {String(zIdx + 1).padStart(2, '0')}
                            {zone.subtitle ? ` · ${zone.subtitle}` : ''}
                          </p>
                          <h3 className="text-[1.0625rem] font-bold tracking-tight text-[#1C1917] leading-snug">
                            {zone.title}
                          </h3>
                        </div>

                        <p
                          data-anchor-id={`zone-desc-${zone.id}`}
                          className="reader-paragraph font-editorial text-[0.875rem] leading-[1.44] text-[#433E39] mb-[0.375rem]"
                        >
                          {zone.description}
                        </p>

                        {zone.places.map((place) => {
                          const placeNumber = placeNumberMap.get(place.id) ?? 0;
                          const isHighlighted = highlightedPlaceId === place.id;
                          const pPageNum = placePageMap.get(place.id) ?? currentPageNumber;
                          const inlinePhoto = placeInlinePhotoById.get(place.id);
                          const allPlacePhotos = placeAllPhotosById.get(place.id) || [];

                          return (
                            <article
                              key={place.id}
                              onClick={() =>
                                exitShellFullscreenThen(() => onOpenPlace(place.id, pPageNum))
                              }
                              className={`reader-place-entry mb-[0.4375rem] cursor-pointer transition-colors ${
                                isHighlighted
                                  ? 'bg-[#FDF5F6] border-l-[0.1875rem] border-[#8B1E2B] pl-[0.5rem] pr-[0.25rem]'
                                  : 'hover:bg-[#FAF7F0] px-[0.1875rem]'
                              }`}
                            >
                              {/* Intestazione del luogo: break-inside: avoid + break-after: avoid */}
                              <div
                                data-anchor-id={`place-${place.id}`}
                                data-place-id={place.id}
                                className="reader-place-header border-t border-[#E4DDD1] pt-[0.3125rem] pb-[0.125rem]"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-x-[0.375rem] gap-y-[0.125rem]">
                                  <div className="flex flex-wrap items-baseline gap-x-[0.375rem] gap-y-[0.125rem] min-w-0">
                                    <span className="font-mono tabular-nums text-[0.6875rem] font-bold text-[#8B1E2B] shrink-0">
                                      #{placeNumber}
                                    </span>
                                    <h4 className="text-[0.9375rem] font-bold text-[#1C1917] leading-tight">
                                      <button
                                        type="button"
                                        tabIndex={pPageNum === currentPageNumber ? 0 : -1}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          exitShellFullscreenThen(() =>
                                            onOpenPlace(place.id, pPageNum)
                                          );
                                        }}
                                        className="text-left hover:text-[#8B1E2B] cursor-pointer focus:outline-none focus:underline"
                                      >
                                        {place.nameIt}
                                      </button>
                                    </h4>
                                    <PolishNameInline
                                      namePl={place.namePl}
                                      nameIt={place.nameIt}
                                      size="xs"
                                    />
                                  </div>

                                  <div className="flex flex-wrap items-center gap-[0.25rem] shrink-0">
                                    <StarBadge stars={place.stars} compact />
                                    {place.unesco && <UnescoInsignia compact />}
                                    {place.verificationNote && (
                                      <VerificationNotice note={place.verificationNote} compact />
                                    )}
                                  </div>
                                </div>

                                <div className="text-[0.6875rem] text-[#5C554E] flex flex-wrap items-center justify-between gap-x-[0.375rem] leading-tight mt-[0.0625rem]">
                                  <span className="flex flex-wrap items-center gap-x-[0.25rem] min-w-0">
                                    <span>{PLACE_TYPE_LABELS[place.type]}</span>
                                    <span aria-hidden="true">·</span>
                                    <CategoryMetadata categories={place.categories} />
                                    <span aria-hidden="true">·</span>
                                    <span>{place.practical.recommendedTime}</span>
                                  </span>
                                  <span className="font-semibold text-[#8B1E2B] shrink-0">
                                    Scheda →
                                  </span>
                                </div>
                              </div>

                              {/* Descrizione del punto di interesse: break-inside: auto */}
                              <p
                                data-anchor-id={`place-p-${place.id}`}
                                className="reader-paragraph font-editorial text-[0.875rem] leading-[1.44] text-[#292524]"
                              >
                                {place.description.presentation}
                              </p>

                              {place.verificationNote && (
                                <p className="reader-paragraph font-editorial text-[0.75rem] text-[#7C4A03] italic mt-[0.125rem] leading-[1.35]">
                                  Nota di verifica: {place.verificationNote}
                                </p>
                              )}

                              {/* Foto unica (non ripetuta) dopo la descrizione: se non entra passa alla colonna/pagina successiva */}
                              {inlinePhoto && getPhotoSrc(inlinePhoto) && (
                                <figure
                                  data-anchor-id={`place-photo-${place.id}-0`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const gallery =
                                      allPlacePhotos.length > 0 ? allPlacePhotos : [inlinePhoto];
                                    const idx = Math.max(
                                      0,
                                      gallery.findIndex((g) => g.imageId === inlinePhoto.imageId)
                                    );
                                    setLightbox({
                                      title: `#${placeNumber} ${place.nameIt}`,
                                      photos: gallery,
                                      index: idx,
                                    });
                                  }}
                                  className="reader-media-block mt-[0.3125rem] mb-[0.125rem] border border-[#E2DBD0] rounded-sm bg-[#FAF8F4] overflow-hidden cursor-zoom-in group"
                                >
                                  <div
                                    className="relative w-full overflow-hidden bg-[#EBE6DF]"
                                    style={{ height: `${photoHeightPx}px` }}
                                  >
                                    <img
                                      src={getPhotoSrc(inlinePhoto) || ''}
                                      alt={inlinePhoto.alt || place.nameIt}
                                      referrerPolicy="no-referrer"
                                      onError={() => markPhotoFailed(inlinePhoto.imageId)}
                                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                                    />
                                    <span className="absolute bottom-[0.25rem] right-[0.25rem] inline-flex items-center gap-[0.1875rem] px-[0.375rem] py-[0.125rem] rounded-sm bg-black/65 text-white text-[0.625rem] font-medium">
                                      <ZoomIn className="w-[0.6875rem] h-[0.6875rem]" aria-hidden="true" />
                                      <span>
                                        {allPlacePhotos.length > 1
                                          ? `1/${allPlacePhotos.length} foto`
                                          : 'Ingrandisci'}
                                      </span>
                                    </span>
                                  </div>
                                  <figcaption className="px-[0.4375rem] py-[0.25rem] text-[0.6875rem] text-[#433E39] leading-snug">
                                    <strong className="font-sans text-[#1C1917]">
                                      #{placeNumber} {place.nameIt}
                                    </strong>
                                    {inlinePhoto.caption ? ` — ${inlinePhoto.caption}` : ''}
                                  </figcaption>
                                </figure>
                              )}
                            </article>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Freccia destra laterale */}
          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Pagina successiva"
            className={`touch-target hidden md:inline-flex items-center justify-center absolute right-[0.5rem] top-1/2 -translate-y-1/2 z-10 w-[2.625rem] h-[3.25rem] rounded-sm border shadow-sm transition-colors ${
              canGoNext
                ? 'bg-white/95 border-[#D8D0C3] text-[#1C1917] hover:border-[#8B1E2B] hover:text-[#8B1E2B] cursor-pointer'
                : 'bg-white/40 border-[#E2DBD0] text-[#B8AFA3] cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-[1.375rem] h-[1.375rem]" aria-hidden="true" />
          </button>
        </div>

        {/* Pannello Indice dei luoghi raggruppati per zona */}
        {indexOpen && (
          <aside
            aria-label="Indice dei luoghi raggruppati per zona"
            className="w-full sm:w-[22rem] max-w-full bg-[#FAF8F4] border-l border-[#D8D0C3] flex flex-col h-full shrink-0 absolute sm:static inset-0 z-20"
          >
            <div className="shrink-0 px-[1rem] py-[0.75rem] border-b border-[#E2DBD0] bg-white flex items-center justify-between gap-[0.5rem]">
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[#8B1E2B]">
                  Indice della guida
                </p>
                <h2 className="font-editorial text-[1rem] font-bold text-[#1C1917]">
                  {city.nameIt} per zone ({totalCityPlaces})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label="Chiudi indice"
                className="touch-target inline-flex items-center justify-center rounded-sm border border-[#E2DBD0] bg-[#FAF8F4] text-[#1C1917] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <X className="w-[1.125rem] h-[1.125rem]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto mivoka-scroll p-[0.75rem] space-y-[1rem]">
              <button
                type="button"
                onClick={() => {
                  activeAnchorIdRef.current = `city-title-${city.id}`;
                  skipNextAnchorCaptureRef.current = true;
                  goToPage(0);
                  setIndexOpen(false);
                }}
                className="touch-target w-full text-left px-[0.75rem] py-[0.5rem] rounded-sm bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] flex items-center justify-between gap-[0.5rem] text-[0.8125rem] font-semibold text-[#1C1917] cursor-pointer"
              >
                <span>Inizio · Mappa e panoramica di {city.nameIt}</span>
                <span className="tabular-nums text-[0.75rem] text-[#8B1E2B]">Pag. 1</span>
              </button>

              {zones.map((zone, zIdx) => (
                <div key={zone.id} className="space-y-[0.375rem]">
                  <div className="px-[0.25rem]">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[#8B1E2B]">
                      Zona {String(zIdx + 1).padStart(2, '0')}
                    </p>
                    <h3 className="font-editorial text-[0.9375rem] font-bold text-[#1C1917]">
                      {zone.title}
                    </h3>
                  </div>

                  <ul className="space-y-[0.25rem]">
                    {zone.places.map((p) => {
                      const num = placeNumberMap.get(p.id) ?? 0;
                      const pPage = placePageMap.get(p.id) ?? 1;
                      const isCurrentVisible = pPage === currentPageNumber;

                      return (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => handleJumpToPlace(p.id)}
                            className={`touch-target w-full text-left px-[0.625rem] py-[0.5rem] rounded-sm border transition-colors flex items-center justify-between gap-[0.5rem] cursor-pointer ${
                              isCurrentVisible
                                ? 'bg-[#FDF5F6] border-[#8B1E2B] text-[#1C1917]'
                                : 'bg-white border-[#E2DBD0] hover:border-[#8B1E2B]'
                            }`}
                          >
                            <span className="min-w-0 flex items-baseline gap-[0.375rem]">
                              <span className="font-mono tabular-nums text-[0.6875rem] font-bold text-[#8B1E2B] shrink-0">
                                #{num}
                              </span>
                              <span className="text-[0.8125rem] font-medium text-[#1C1917] truncate">
                                {p.nameIt}
                                {p.namePl.toLowerCase() !== p.nameIt.toLowerCase() && (
                                  <span className="italic font-normal text-[#5C554E] ml-[0.25rem] text-[0.75rem]">
                                    ({p.namePl})
                                  </span>
                                )}
                                {p.stars > 0 && (
                                  <span className="text-[#8B1E2B] ml-[0.25rem]" aria-hidden="true">
                                    {p.stars === 2 ? '★★' : '★'}
                                  </span>
                                )}
                              </span>
                            </span>
                            <span className="tabular-nums text-[0.75rem] font-semibold text-[#5C554E] shrink-0">
                              Pag. {pPage}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>

      {/* Barra inferiore: controlli pagina touch + indicatore pagina + barra avanzamento */}
      <footer className="reader-compact-bar shrink-0 bg-[#FAF8F4] border-t border-[#D8D0C3] px-[0.625rem] sm:px-[1.125rem] py-[0.375rem] space-y-[0.25rem]">
        <div className="w-full h-[0.25rem] bg-[#E2DBD0] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8B1E2B] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-[0.5rem]">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            className={`touch-target reader-compact-btn inline-flex items-center gap-[0.25rem] px-[0.75rem] py-[0.25rem] text-[0.8125rem] font-semibold rounded-sm border transition-colors ${
              canGoPrev
                ? 'bg-white border-[#D8D0C3] text-[#1C1917] hover:border-[#8B1E2B] cursor-pointer'
                : 'bg-[#F2EEE6] border-[#E2DBD0] text-[#A89F94] cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-[1rem] h-[1rem]" aria-hidden="true" />
            <span>Precedente</span>
          </button>

          <div className="flex items-center gap-[0.625rem] text-[0.8125rem]">
            <span className="tabular-nums font-semibold text-[#1C1917]">
              {currentPageNumber} / {totalPages}
            </span>
            <button
              type="button"
              onClick={toggleBookEffect}
              className="md:hidden text-[0.75rem] text-[#8B1E2B] underline cursor-pointer"
            >
              {bookEffect ? 'Effetto: Sì' : 'Effetto: No'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            className={`touch-target reader-compact-btn inline-flex items-center gap-[0.25rem] px-[0.75rem] py-[0.25rem] text-[0.8125rem] font-semibold rounded-sm border transition-colors ${
              canGoNext
                ? 'bg-white border-[#D8D0C3] text-[#1C1917] hover:border-[#8B1E2B] cursor-pointer'
                : 'bg-[#F2EEE6] border-[#E2DBD0] text-[#A89F94] cursor-not-allowed'
            }`}
          >
            <span>Successiva</span>
            <ChevronRight className="w-[1rem] h-[1rem]" aria-hidden="true" />
          </button>
        </div>
      </footer>

      {/* Mappa completa a tutto schermo (occupa l'intero spazio dello schermo) */}
      {expandedMapOpen && orderedCityPlaces.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Mappa interattiva completa di ${city.nameIt}`}
          className="fixed inset-0 z-[100] mivoka-reader-shell bg-white flex flex-col overflow-hidden"
        >
          <CityTouristMap
            city={city}
            places={orderedCityPlaces}
            placeNumbers={placeNumberMap}
            focusPlaceId={mapSelectedPlaceId}
            fitViewport
            initialHideSidebar
            onCloseFullscreen={() => setExpandedMapOpen(false)}
            onOpenPlace={(pid) => {
              setExpandedMapOpen(false);
              exitShellFullscreenThen(() => onOpenPlace(pid, currentPageNumber));
            }}
          />
        </div>
      )}

      {/* Lightbox fotografia (fuori dal contenitore traslato) */}
      {lightbox && lightbox.photos[lightbox.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografia ingrandita: ${lightbox.title}`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-[1rem] sm:p-[2rem]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[64rem] w-full bg-[#1C1917] text-[#FAF8F4] border border-white/15 rounded-sm overflow-hidden flex flex-col max-h-[92dvh]"
          >
            <div className="flex items-center justify-between gap-[1rem] px-[1rem] py-[0.75rem] border-b border-white/15 text-[0.75rem]">
              <span className="font-semibold truncate">
                {lightbox.title} · {lightbox.index + 1} / {lightbox.photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Chiudi fotografia"
                className="touch-target inline-flex items-center gap-[0.25rem] px-[0.5rem] py-[0.25rem] text-white/85 hover:text-white cursor-pointer"
              >
                <X className="w-[1rem] h-[1rem]" aria-hidden="true" />
                <span>Chiudi</span>
              </button>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[14rem] max-h-[68dvh] overflow-hidden">
              <img
                src={getPhotoSrc(lightbox.photos[lightbox.index]) || ''}
                alt={lightbox.photos[lightbox.index].alt || lightbox.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[68dvh] w-auto h-auto object-contain"
              />

              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.photos.length) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    aria-label="Fotografia precedente"
                    className="touch-target absolute left-[0.75rem] top-1/2 -translate-y-1/2 p-[0.5rem] rounded-full bg-black/65 text-white hover:bg-black/90 cursor-pointer"
                  >
                    <ChevronLeft className="w-[1.25rem] h-[1.25rem]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                      )
                    }
                    aria-label="Fotografia successiva"
                    className="touch-target absolute right-[0.75rem] top-1/2 -translate-y-1/2 p-[0.5rem] rounded-full bg-black/65 text-white hover:bg-black/90 cursor-pointer"
                  >
                    <ChevronRight className="w-[1.25rem] h-[1.25rem]" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-[1rem] py-[0.625rem] border-t border-white/15 text-[0.75rem] text-white/85 flex flex-wrap items-center justify-between gap-[0.5rem]">
              <span>
                {lightbox.photos[lightbox.index].caption || lightbox.photos[lightbox.index].alt}
              </span>
              <span className="text-white/60">
                {lightbox.photos[lightbox.index].author} · {lightbox.photos[lightbox.index].license}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
