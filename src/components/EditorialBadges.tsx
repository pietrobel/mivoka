import React, { useState } from 'react';
import {
  Castle,
  Church,
  Landmark,
  MapPin,
  Trees,
  Building2,
  Compass,
  Award,
} from 'lucide-react';
import { CategoryType, ImageKey, PhotoAsset, PlaceType, StarRating } from '../types/guide';

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  storico: 'Storico',
  artistico: 'Artistico',
  religioso: 'Religioso',
  ambientale: 'Ambientale',
};

export const PLACE_TYPE_LABELS: Record<PlaceType, string> = {
  monumento: 'Monumento',
  castello: 'Castello / Palazzo',
  chiesa: 'Chiesa / Cattedrale',
  santuario: 'Santuario',
  museo: 'Museo',
  'parco-nazionale': 'Parco Nazionale',
  'parco-paesaggistico': 'Parco Paesaggistico',
  natura: 'Area Naturale',
  quartiere: 'Quartiere Storico',
  piazza: 'Piazza Storica',
  'sito-storico': 'Sito Storico e Memoria',
};

export function StarBadge({
  stars,
  compact = false,
}: {
  stars: StarRating;
  compact?: boolean;
}) {
  if (stars === 2) {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#8B1E2B] print:text-black"
        title="Valutazione Touring: Da non perdere"
      >
        <span aria-hidden="true" className="text-sm leading-none">
          ★★
        </span>
        {!compact && <span>DA NON PERDERE</span>}
      </span>
    );
  }
  if (stars === 1) {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#9A6B16] print:text-black"
        title="Valutazione Touring: Consigliato"
      >
        <span aria-hidden="true" className="text-sm leading-none">
          ★
        </span>
        {!compact && <span>CONSIGLIATO</span>}
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C554E] print:text-black"
      title="Interessante se si ha tempo"
    >
      <span>{compact ? '—' : 'INTERESSANTE SE SI HA TEMPO'}</span>
    </span>
  );
}

export function UnescoInsignia({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[#1E3A5F] print:text-black print:border print:border-black print:px-1 print:rounded-sm"
      title="Sito riconosciuto Patrimonio Mondiale UNESCO"
    >
      <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? 'UNESCO' : 'PATRIMONIO UNESCO'}</span>
    </span>
  );
}

export function CategoryMetadata({
  categories,
}: {
  categories: CategoryType[];
}) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-xs text-[#5C554E] print:text-black">
      {categories.map((cat, idx) => (
        <React.Fragment key={cat}>
          {idx > 0 && <span aria-hidden="true">·</span>}
          <span
            className={
              cat === 'ambientale' ? 'text-[#1F4D36] print:text-black font-medium' : undefined
            }
          >
            {CATEGORY_LABELS[cat]}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
}

export function VerificationNotice({
  note,
  compact = false,
}: {
  note: string;
  compact?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7C4A03] bg-[#FDF7E7] border border-[#E6CE91] px-2 py-0.5 rounded-sm print-bw-badge"
      title={note}
    >
      <span>{compact ? 'Da verificare' : note}</span>
    </span>
  );
}

function getPlacePlateIcon(type?: PlaceType, categories?: CategoryType[]) {
  if (type === 'castello') return Castle;
  if (type === 'chiesa' || type === 'santuario') return Church;
  if (
    type === 'parco-nazionale' ||
    type === 'parco-paesaggistico' ||
    type === 'natura' ||
    (categories && categories.includes('ambientale') && categories.length === 1)
  ) {
    return Trees;
  }
  if (type === 'quartiere' || type === 'piazza') return Building2;
  if (type === 'museo' || type === 'monumento' || type === 'sito-storico')
    return Landmark;
  return Compass;
}

export function PlacePlatePlaceholder({
  titleIt,
  titlePl,
  subtitle,
  type,
  categories,
  aspectClass = 'responsive-frame',
}: {
  titleIt: string;
  titlePl?: string;
  subtitle?: string;
  type?: PlaceType;
  categories?: CategoryType[];
  aspectClass?: string;
}) {
  const isNature =
    type === 'parco-nazionale' ||
    type === 'parco-paesaggistico' ||
    type === 'natura' ||
    (categories && categories.includes('ambientale') && !categories.includes('storico'));

  const Icon = getPlacePlateIcon(type, categories);

  return (
    <figure className="m-0">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border ${
          isNature
            ? 'bg-[#EEF3EF] border-[#D3DFD6] text-[#1F4D36]'
            : 'bg-[#F2EEE6] border-[#DFD8CB] text-[#433E39]'
        } flex flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between gap-2 text-xs tracking-wider uppercase opacity-75">
          <span className="truncate">
            {subtitle || (type ? PLACE_TYPE_LABELS[type] : 'Scheda geografica')}
          </span>
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        </div>

        <div className="my-auto py-2">
          <p className="font-editorial text-lg sm:text-xl font-semibold leading-snug text-[#1C1917]">
            {titleIt}
          </p>
          {titlePl && titlePl !== titleIt && (
            <p className="text-xs sm:text-sm text-[#5C554E] mt-1">{titlePl}</p>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#5C554E] border-t border-black/10 pt-2">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3" aria-hidden="true" />
            <span>Tavola documentaria Mivoka</span>
          </span>
          <span>Senza foto verificata</span>
        </div>
      </div>
    </figure>
  );
}

export function PlaceVisual({
  photo,
  imageCaption,
  titleIt,
  titlePl,
  subtitle,
  type,
  categories,
  aspectClass = 'responsive-frame',
  showCaption = true,
}: {
  photo?: PhotoAsset;
  imageKey?: ImageKey;
  imageCaption?: string;
  titleIt: string;
  titlePl?: string;
  subtitle?: string;
  type?: PlaceType;
  categories?: CategoryType[];
  aspectClass?: string;
  showCaption?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  // Priorità: 1. Fotografia locale incorporata, 2. Fotografia online Wikimedia Commons, 3. Segnaposto grafico
  const resolvedSrc = photo ? photo.localData || photo.remoteUrl : undefined;
  const resolvedAlt = photo?.alt || titleIt;
  const resolvedCaption = photo?.caption || imageCaption || resolvedAlt;

  if (resolvedSrc && !imgFailed) {
    return (
      <figure className="m-0">
        <div
          className={`relative w-full ${aspectClass} overflow-hidden rounded-sm bg-[#EBE6DF] border border-[#E2DBD0]`}
        >
          <img
            src={resolvedSrc}
            alt={resolvedAlt}
            loading={photo?.localData ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
        {showCaption && resolvedCaption && (
          <figcaption className="mt-2 space-y-0.5">
            <p className="text-xs font-editorial italic text-[#5C554E]">
              {resolvedCaption}
            </p>
            {photo && (
              <p className="text-[11px] text-[#5C554E]">
                {photo.author} · {photo.license} ·{' '}
                {photo.localData ? 'Offline' : 'Wikimedia Commons'}
              </p>
            )}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <PlacePlatePlaceholder
      titleIt={titleIt}
      titlePl={titlePl}
      subtitle={subtitle}
      type={type}
      categories={categories}
      aspectClass={aspectClass}
    />
  );
}
