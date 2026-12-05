import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImageOff,
  Maximize2,
  X,
} from 'lucide-react';
import {
  CategoryType,
  PhotoAsset,
  PlaceType,
} from '../types/guide';
import { PlacePlatePlaceholder } from './EditorialBadges';

interface PhotoGalleryProps {
  mainPhoto?: PhotoAsset;
  galleryPhotos?: PhotoAsset[];
  instagramUrl?: string;
  titleIt: string;
  titlePl?: string;
  subtitle?: string;
  type?: PlaceType;
  categories?: CategoryType[];
  aspectClass?: string;
}

function getEffectiveSrc(
  photo: PhotoAsset,
  preferRemoteFallback: boolean
): string | null {
  if (photo.localData && !preferRemoteFallback) {
    return photo.localData;
  }
  if (photo.remoteUrl) {
    return photo.remoteUrl;
  }
  return photo.localData || null;
}

export function PhotoGallery({
  mainPhoto,
  galleryPhotos = [],
  instagramUrl,
  titleIt,
  titlePl,
  subtitle,
  type,
  categories,
  aspectClass = 'responsive-frame',
}: PhotoGalleryProps) {
  const allPhotos: PhotoAsset[] = [];
  if (mainPhoto) allPhotos.push(mainPhoto);
  for (const gp of galleryPhotos) {
    if (!allPhotos.some((p) => p.imageId === gp.imageId)) {
      allPhotos.push(gp);
    }
  }

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  // Reset selected index when entity changes
  useEffect(() => {
    setSelectedIndex(0);
    setLightboxOpen(false);
    setCreditsOpen(false);
  }, [titleIt, mainPhoto?.imageId]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!lightboxOpen || allPhotos.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % allPhotos.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          (prev - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, allPhotos.length]);

  const activePhoto = allPhotos[selectedIndex] || allPhotos[0];
  const effectiveInstagramUrl =
    instagramUrl || activePhoto?.instagramUrl || undefined;

  const markFailed = (imageId: string) => {
    setFailedIds((prev) => ({ ...prev, [imageId]: true }));
  };

  const activeSrc = activePhoto ? getEffectiveSrc(activePhoto, false) : null;
  const activeFailed = activePhoto ? Boolean(failedIds[activePhoto.imageId]) : false;

  return (
    <div className="space-y-3">
      {/* Fotografia principale o segnaposto grafico personalizzato */}
      {activePhoto && activeSrc && !activeFailed ? (
        <figure className="m-0">
          <div
            className={`relative w-full ${aspectClass} overflow-hidden rounded-sm bg-[#EBE6DF] border border-[#E2DBD0] group`}
          >
            <img
              src={activeSrc}
              alt={activePhoto.alt || titleIt}
              referrerPolicy="no-referrer"
              onError={() => markFailed(activePhoto.imageId)}
              onClick={() => setLightboxOpen(true)}
              className="w-full h-full object-cover cursor-zoom-in transition-transform duration-200 group-hover:scale-[1.01]"
            />

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="no-print absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-[#1C1917]/80 text-white rounded-sm hover:bg-[#1C1917] transition-colors cursor-pointer"
              aria-label="Ingrandisci fotografia"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ingrandisci</span>
            </button>
          </div>

          <figcaption className="mt-2 space-y-1">
            <p className="text-xs font-editorial italic text-[#433E39]">
              {activePhoto.caption || activePhoto.alt}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C554E]">
              <span>
                {activePhoto.localData
                  ? 'Archivio locale (disponibile offline)'
                  : 'Wikimedia Commons (richiede connessione)'}
                {' · '}
                Autore: {activePhoto.author} ({activePhoto.license})
              </span>
              <button
                type="button"
                onClick={() => setCreditsOpen((v) => !v)}
                className="no-print font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                {creditsOpen ? 'Nascondi crediti fotografici' : 'Crediti fotografici'}
              </button>
            </div>
          </figcaption>
        </figure>
      ) : activePhoto && activeFailed ? (
        <div className="space-y-2">
          <div
            className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border border-[#DFD8CB] bg-[#F2EEE6] flex flex-col items-center justify-center p-5 text-center`}
          >
            <ImageOff className="w-6 h-6 text-[#8B1E2B] mb-2" aria-hidden="true" />
            <p className="font-editorial text-base font-semibold text-[#1C1917]">
              {titleIt}
            </p>
            <p className="text-xs text-[#5C554E] mt-1 max-w-sm">
              Fotografia remota da Wikimedia Commons non raggiungibile in modalità offline.
            </p>
            {activePhoto.sourcePageUrl && (
              <a
                href={activePhoto.sourcePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-2 text-xs font-medium text-[#8B1E2B] hover:underline"
              >
                Scheda immagine su Wikimedia Commons →
              </a>
            )}
          </div>
          {allPhotos.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCreditsOpen((v) => !v)}
                className="no-print text-[11px] font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                {creditsOpen ? 'Nascondi crediti fotografici' : 'Crediti fotografici'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <PlacePlatePlaceholder
          titleIt={titleIt}
          titlePl={titlePl}
          subtitle={subtitle}
          type={type}
          categories={categories}
          aspectClass={aspectClass}
        />
      )}

      {/* Galleria scorrevole di fotografie aggiuntive */}
      {allPhotos.length > 1 && (
        <div className="no-print space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs text-[#5C554E]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#433E39]">
              <Camera className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
              <span>Galleria fotografica ({allPhotos.length})</span>
            </span>
            <span className="tabular-nums">
              {selectedIndex + 1} / {allPhotos.length}
            </span>
          </div>

          <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
            {allPhotos.map((item, idx) => {
              const thumbSrc = getEffectiveSrc(item, false);
              const thumbFailed = Boolean(failedIds[item.imageId]);
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.imageId}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-sm overflow-hidden border transition-colors cursor-pointer bg-[#EBE6DF] ${
                    isSelected
                      ? 'border-[#8B1E2B] ring-1 ring-[#8B1E2B]'
                      : 'border-[#D8D0C3] hover:border-[#8B1E2B]/60'
                  }`}
                  aria-label={`Seleziona foto ${idx + 1}: ${item.alt}`}
                >
                  {thumbSrc && !thumbFailed ? (
                    <img
                      src={thumbSrc}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(item.imageId)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-1.5 text-[10px] text-[#5C554E] bg-[#F2EEE6]">
                      <ImageOff className="w-3.5 h-3.5 mb-0.5" aria-hidden="true" />
                      <span className="truncate w-full text-center">Offline</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Area Crediti fotografici consultabile */}
      {creditsOpen && allPhotos.length > 0 && (
        <div className="no-print bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 space-y-3 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#5C554E]">
            Crediti fotografici e licenze ({allPhotos.length})
          </p>
          <ul className="space-y-2.5 divide-y divide-[#E2DBD0]">
            {allPhotos.map((p, idx) => (
              <li key={`cred-${p.imageId}`} className="pt-2.5 first:pt-0 space-y-0.5">
                <p className="font-medium text-[#1C1917]">
                  {idx + 1}. {p.caption || p.alt}
                </p>
                <p className="text-[#433E39]">
                  <span className="font-medium">Autore:</span> {p.author} ·{' '}
                  <span className="font-medium">Licenza:</span> {p.license} ·{' '}
                  <span>
                    {p.localData
                      ? 'Incorporata offline'
                      : 'Solo online (Wikimedia Commons)'}
                  </span>
                </p>
                <p className="text-[#5C554E]">{p.attribution}</p>
                {p.sourcePageUrl && (
                  <a
                    href={p.sourcePageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#8B1E2B] hover:underline font-medium"
                  >
                    <span>Pagina originale su Wikimedia Commons</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pulsante Instagram verificato (soltanto se presente collegamento pertinente e verificato) */}
      {effectiveInstagramUrl && (
        <div className="no-print pt-0.5">
          <a
            href={effectiveInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-white border border-[#D8D0C3] text-[#292524] rounded-sm hover:border-[#8B1E2B] hover:text-[#8B1E2B] transition-colors"
          >
            <Camera className="w-3.5 h-3.5 text-[#8B1E2B]" aria-hidden="true" />
            <span>Altre fotografie su Instagram</span>
            <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Lightbox per ingrandimento e navigazione tra le fotografie */}
      {lightboxOpen && activePhoto && (
        <div
          className="no-print fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Galleria ingrandita: ${titleIt}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#1C1917] text-[#FAF8F4] border border-white/15 rounded-sm overflow-hidden flex flex-col max-h-[92dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/15 text-xs">
              <span className="font-semibold truncate">
                {titleIt} · {selectedIndex + 1} / {allPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center gap-1 px-2 py-1 text-white/80 hover:text-white cursor-pointer"
                aria-label="Chiudi ingrandimento"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Chiudi</span>
              </button>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[16rem] max-h-[68dvh] overflow-hidden">
              {activeSrc && !activeFailed ? (
                <img
                  src={activeSrc}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(activePhoto.imageId)}
                  className="max-w-full max-h-[68dvh] w-auto h-auto object-contain"
                />
              ) : (
                <div className="p-8 text-center text-sm text-white/75">
                  Immagine non disponibile in modalità offline.
                </div>
              )}

              {allPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (prev) => (prev - 1 + allPhotos.length) % allPhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                    aria-label="Fotografia precedente"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev + 1) % allPhotos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                    aria-label="Fotografia successiva"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 bg-[#24201D] border-t border-white/15 space-y-1 text-xs">
              <p className="text-sm font-editorial text-white">
                {activePhoto.caption || activePhoto.alt}
              </p>
              <p className="text-white/75">
                {activePhoto.attribution} ·{' '}
                {activePhoto.localData ? 'Disponibile offline' : 'Wikimedia Commons online'}
              </p>
              {activePhoto.sourcePageUrl && (
                <a
                  href={activePhoto.sourcePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F2D184] hover:underline pt-0.5"
                >
                  <span>Apri scheda originale su Wikimedia Commons</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
