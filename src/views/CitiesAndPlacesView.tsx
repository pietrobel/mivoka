import React, { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Plus,
  Printer,
  Train,
  Info,
  AlertCircle,
  Accessibility,
  Check,
  Search,
} from 'lucide-react';
import { CITIES, CITY_BY_ID } from '../data/cities';
import { PLACE_BY_ID, getPlacesByCity } from '../data/places';
import { VOIVODESHIPS, VOIVODESHIP_BY_ID } from '../data/voivodships';
import { CategoryType, Place, StarRating, TripDay, ViewRoute } from '../types/guide';
import {
  CATEGORY_LABELS,
  CategoryMetadata,
  PLACE_TYPE_LABELS,
  PlaceVisual,
  StarBadge,
  UnescoInsignia,
  VerificationNotice,
} from '../components/EditorialBadges';
import { PhotoGallery } from '../components/PhotoGallery';
import { resolveEntityMedia } from '../data/photos';

export function CitiesIndexView({
  initialVoivodeshipId,
  onNavigate,
}: {
  initialVoivodeshipId?: string;
  onNavigate: (route: ViewRoute) => void;
}) {
  const [filterVoiv, setFilterVoiv] = useState(initialVoivodeshipId || '');

  const filtered = useMemo(() => {
    const list = filterVoiv
      ? CITIES.filter((c) => c.voivodeshipId === filterVoiv)
      : CITIES;
    return [...list].sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it'));
  }, [filterVoiv]);

  return (
    <div className="space-y-8">
      <header className="border-b border-[#E2DBD0] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Atlante urbano e naturalistico
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] mt-1">
            Città e località della Polonia
          </h1>
          <p className="text-sm sm:text-base text-[#433E39] mt-2 max-w-2xl leading-relaxed">
            Tutte le città storiche, i borghi meno noti e i grandi poli naturalistici suddivisi per voivodato e per zone di visita.
          </p>
        </div>

        <div className="shrink-0">
          <label htmlFor="cities-voiv-filter" className="sr-only">
            Filtra per voivodato
          </label>
          <select
            id="cities-voiv-filter"
            value={filterVoiv}
            onChange={(e) => setFilterVoiv(e.target.value)}
            className="text-sm bg-white border border-[#D8D0C3] rounded-sm px-3 py-2 text-[#1C1917]"
          >
            <option value="">Tutti i 16 voivodati ({CITIES.length})</option>
            {VOIVODESHIPS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.nameIt} ({v.namePl})
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {filtered.map((city) => {
          const cityPlaceIds = new Set([
            ...city.zones.flatMap((z) => z.placeIds),
            ...getPlacesByCity(city.id).map((p) => p.id),
          ]);
          const totalPlaces = cityPlaceIds.size;
          const voiv = VOIVODESHIP_BY_ID[city.voivodeshipId];
          const cityMedia = resolveEntityMedia('city', city.id, city);
          return (
            <article
              key={city.id}
              className="bg-white border border-[#E2DBD0] rounded-sm p-5 flex flex-col justify-between gap-4 hover:border-[#8B1E2B] transition-colors"
            >
              <div>
                <PlaceVisual
                  photo={cityMedia.mainPhoto}
                  titleIt={city.nameIt}
                  titlePl={city.namePl}
                  subtitle={voiv?.nameIt}
                  aspectClass="responsive-frame"
                  showCaption={false}
                />
                <div className="mt-3 text-xs text-[#5C554E] flex flex-wrap items-center gap-1.5">
                  <span>{city.namePl}</span>
                  <span aria-hidden="true">·</span>
                  <span>{voiv?.nameIt}</span>
                </div>
                <h2 className="font-editorial text-xl font-bold text-[#1C1917] mt-1">
                  {city.nameIt}
                </h2>
                <p className="text-sm text-[#292524] mt-2 leading-relaxed line-clamp-3">
                  {city.overview}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2DBD0] flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C554E]">
                  {totalPlaces} {totalPlaces === 1 ? 'scheda' : 'schede'} ·{' '}
                  {city.recommendedDuration}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'city', cityId: city.id })}
                  className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  Apri guida →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface CityDetailViewProps {
  cityId: string;
  onNavigate: (route: ViewRoute) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  tripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

export function CityDetailView({
  cityId,
  onNavigate,
  isFavorite,
  onToggleFavorite,
  tripDays,
  onAddToTrip,
}: CityDetailViewProps) {
  const city = CITY_BY_ID[cityId];
  const [selectedDayId, setSelectedDayId] = useState(tripDays[0]?.id || '');
  const [addedConfirm, setAddedConfirm] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryType[]>([]);
  const [selectedStar, setSelectedStar] = useState<StarRating | null>(null);
  const [onlyUnesco, setOnlyUnesco] = useState(false);

  React.useEffect(() => {
    setCityQuery('');
    setSelectedCategories([]);
    setSelectedStar(null);
    setOnlyUnesco(false);
  }, [cityId]);

  const mergedZones = useMemo(() => {
    if (!city) return [];
    const seen = new Set<string>();
    const zonesList: {
      id: string;
      title: string;
      subtitle?: string;
      description: string;
      places: Place[];
    }[] = [];

    for (const z of city.zones) {
      const zPlaces: Place[] = [];
      for (const pid of z.placeIds) {
        const p = PLACE_BY_ID[pid];
        if (p && !seen.has(p.id)) {
          seen.add(p.id);
          zPlaces.push(p);
        }
      }
      if (zPlaces.length > 0) {
        zonesList.push({
          id: z.id,
          title: z.title,
          subtitle: z.subtitle,
          description: z.description,
          places: zPlaces,
        });
      }
    }

    const extraByZone = new Map<string, Place[]>();
    for (const p of getPlacesByCity(city.id)) {
      if (seen.has(p.id)) continue;
      seen.add(p.id);
      const bucket = extraByZone.get(p.zone) || [];
      bucket.push(p);
      extraByZone.set(p.zone, bucket);
    }

    let extraIdx = 1;
    for (const [zoneTitle, zPlaces] of extraByZone.entries()) {
      zonesList.push({
        id: `auto-${extraIdx++}`,
        title: zoneTitle,
        description: `Monumenti, musei, chiese e luoghi di interesse nella zona «${zoneTitle}».`,
        places: zPlaces,
      });
    }

    return zonesList;
  }, [city]);

  const totalCityPlaces = useMemo(
    () => mergedZones.reduce((acc, z) => acc + z.places.length, 0),
    [mergedZones]
  );

  const filteredZones = useMemo(() => {
    const q = cityQuery
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ł/g, 'l');

    return mergedZones
      .map((z) => {
        const places = z.places.filter((p) => {
          if (
            selectedCategories.length > 0 &&
            !selectedCategories.every((cat) => p.categories.includes(cat))
          ) {
            return false;
          }
          if (selectedStar !== null && p.stars !== selectedStar) return false;
          if (onlyUnesco && !p.unesco) return false;
          if (q) {
            const hay = `${p.nameIt} ${p.namePl} ${p.zone} ${p.description.presentation}`
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/ł/g, 'l');
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { ...z, places };
      })
      .filter((z) => z.places.length > 0);
  }, [mergedZones, cityQuery, selectedCategories, selectedStar, onlyUnesco]);

  const toggleCategory = (cat: CategoryType) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  if (!city) {
    return (
      <div className="py-12 text-center">
        <p className="text-base text-[#5C554E]">Località non trovata.</p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'cities' })}
          className="mt-4 text-sm font-semibold text-[#8B1E2B] hover:underline"
        >
          Torna all’elenco città
        </button>
      </div>
    );
  }

  const voiv = VOIVODESHIP_BY_ID[city.voivodeshipId];
  const nearbyCities = city.nearbyIds
    .map((id) => CITY_BY_ID[id])
    .filter(Boolean);

  const handleAddCity = () => {
    onAddToTrip('city', city.id, selectedDayId || tripDays[0]?.id);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 2200);
  };

  return (
    <article className="print-container space-y-10">
      {/* Intestazione dedicata alla stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Guida Turistica della Polonia</span>
          <span>
            {city.nameIt} ({city.namePl}) · {voiv?.nameIt}
          </span>
        </div>
      </div>

      {/* Breadcrumb e azioni */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-[#5C554E]">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'cities' })}
            className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
          >
            Città e località
          </button>
          <span aria-hidden="true">/</span>
          {voiv && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'voivodeship',
                    voivodeshipId: voiv.id,
                  })
                }
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                {voiv.nameIt}
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-[#1C1917] font-medium">{city.nameIt}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-sm font-medium transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Nei preferiti' : 'Preferiti'}</span>
          </button>

          <div className="inline-flex items-center border border-[#D8D0C3] bg-white rounded-sm overflow-hidden">
            {tripDays.length > 1 && (
              <select
                aria-label="Seleziona giornata di viaggio"
                value={selectedDayId || tripDays[0]?.id}
                onChange={(e) => setSelectedDayId(e.target.value)}
                className="px-2 py-1.5 text-xs bg-white border-r border-[#E2DBD0] text-[#1C1917]"
              >
                {tripDays.map((d) => (
                  <option key={d.id} value={d.id}>
                    Giorno {d.dayNumber}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={handleAddCity}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#8B1E2B] hover:bg-[#FAF8F4] cursor-pointer"
            >
              {addedConfirm ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aggiunta</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Al mio viaggio</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stampa guida PDF</span>
          </button>
        </div>
      </div>

      {/* Intestazione della città */}
      <header className="border-b border-[#E2DBD0] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Guida della località · {city.namePl}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1917]">
            {city.nameIt}
          </h1>

          <div className="text-xs sm:text-sm text-[#5C554E] flex flex-wrap items-center gap-2">
            {voiv && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'voivodeship', voivodeshipId: voiv.id })
                }
                className="font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
              >
                Voivodato: {voiv.nameIt} ({voiv.namePl})
              </button>
            )}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tempo indicativo: {city.recommendedDuration}</span>
            </span>
          </div>

          <p className="text-base sm:text-lg text-[#292524] leading-relaxed">
            {city.overview}
          </p>

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 text-sm text-[#433E39]">
            <span className="font-semibold text-[#1C1917]">
              Posizione geografica:{' '}
            </span>
            {city.geography}
          </div>
        </div>

        <div className="lg:col-span-6">
          {(() => {
            const media = resolveEntityMedia('city', city.id, city);
            return (
              <PhotoGallery
                mainPhoto={media.mainPhoto}
                galleryPhotos={media.galleryPhotos}
                instagramUrl={media.instagramUrl}
                titleIt={city.nameIt}
                titlePl={city.namePl}
                subtitle={voiv ? `${voiv.nameIt} (${voiv.namePl})` : undefined}
                aspectClass="responsive-frame"
              />
            );
          })()}
        </div>
      </header>

      {/* Introduzione storica e Caratteristiche distintive */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
            Profilo storico
          </h2>
          {city.historyIntro.map((para, idx) => (
            <p
              key={idx}
              className={`text-base text-[#292524] leading-relaxed ${
                idx === 0 ? 'drop-cap' : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>

        <aside className="lg:col-span-5">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 print-break-avoid">
            <h2 className="font-editorial text-xl font-bold text-[#1C1917] mb-3">
              Caratteristiche distintive
            </h2>
            <ul className="space-y-2.5 text-sm text-[#292524] leading-relaxed list-disc pl-5">
              {city.distinctiveTraits.map((trait, i) => (
                <li key={i}>{trait}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Sezioni geografiche specifiche della città */}
      <section className="border-t border-[#E2DBD0] pt-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E2B]">
              Percorso per zone geografiche · {totalCityPlaces} {totalCityPlaces === 1 ? 'scheda' : 'schede'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
              Luoghi di interesse e schede di visita
            </h2>
          </div>

          {mergedZones.length > 1 && (
            <div className="no-print flex flex-wrap gap-1.5 text-xs">
              {mergedZones.map((z) => (
                <a
                  key={`jump-${z.id}`}
                  href={`#zone-${z.id}`}
                  className="px-2.5 py-1 bg-white border border-[#D8D0C3] rounded-sm text-[#433E39] hover:border-[#8B1E2B] hover:text-[#8B1E2B]"
                >
                  {z.title} ({z.places.length})
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Barra filtri per categoria, stelle e UNESCO all'interno della città */}
        {totalCityPlaces > 2 && (
          <div className="no-print bg-white border border-[#E2DBD0] rounded-sm p-4 space-y-3 text-xs">
            {totalCityPlaces > 4 && (
              <div className="relative max-w-md">
                <Search
                  className="w-3.5 h-3.5 text-[#787067] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder={`Filtra all’interno di ${city.nameIt}...`}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#1C1917] focus:outline-none focus:border-[#8B1E2B]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#5C554E] mr-1">Categorie:</span>
              {(['storico', 'artistico', 'religioso', 'ambientale'] as CategoryType[]).map(
                (cat) => {
                  const active = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                          : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  );
                }
              )}

              <span className="text-[#D6CEC2] mx-1" aria-hidden="true">|</span>

              {[
                { val: 2 as StarRating, label: '★★ Da non perdere' },
                { val: 1 as StarRating, label: '★ Consigliato' },
                { val: 0 as StarRating, label: 'Senza stelle' },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() =>
                    setSelectedStar((prev) => (prev === item.val ? null : item.val))
                  }
                  className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                    selectedStar === item.val
                      ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                      : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setOnlyUnesco((v) => !v)}
                className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                  onlyUnesco
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-[#FAF8F4] text-[#292524] border-[#D8D0C3] hover:bg-[#EFEAE0]'
                }`}
              >
                Solo UNESCO
              </button>

              {(cityQuery ||
                selectedCategories.length > 0 ||
                selectedStar !== null ||
                onlyUnesco) && (
                <button
                  type="button"
                  onClick={() => {
                    setCityQuery('');
                    setSelectedCategories([]);
                    setSelectedStar(null);
                    setOnlyUnesco(false);
                  }}
                  className="ml-auto font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  Azzera filtri
                </button>
              )}
            </div>
          </div>
        )}

        {filteredZones.length === 0 ? (
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-6 text-sm text-[#5C554E]">
            Nessun luogo di {city.nameIt} corrisponde ai filtri selezionati.
          </div>
        ) : (
          filteredZones.map((zone, zIdx) => (
            <div key={zone.id} id={`zone-${zone.id}`} className="space-y-4">
              <div className="border-b border-[#E2DBD0] pb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                  Zona {String(zIdx + 1).padStart(2, '0')}
                  {zone.subtitle ? ` · ${zone.subtitle}` : ''}
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[#1C1917] mt-1">
                  {zone.title}
                </h3>
                <p className="text-sm sm:text-base text-[#433E39] mt-1.5 leading-relaxed max-w-3xl">
                  {zone.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
                {zone.places.map((place) => (
                  <article
                    key={place.id}
                    className="bg-white border border-[#E2DBD0] rounded-sm p-5 flex flex-col justify-between gap-4 print-break-avoid"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <StarBadge stars={place.stars} />
                        <div className="flex flex-wrap items-center gap-2">
                          {place.unesco && <UnescoInsignia compact />}
                          {place.verificationNote && (
                            <VerificationNotice note={place.verificationNote} compact />
                          )}
                        </div>
                      </div>

                      <h4 className="font-editorial text-xl font-bold text-[#1C1917] flex flex-wrap items-baseline gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'place', placeId: place.id })
                          }
                          className="text-left hover:text-[#8B1E2B] cursor-pointer"
                        >
                          {place.nameIt}
                        </button>
                        {place.stars > 0 && (
                          <span className="text-sm text-[#8B1E2B]" aria-hidden="true">
                            {place.stars === 2 ? '★★' : '★'}
                          </span>
                        )}
                      </h4>
                      <div className="text-xs text-[#5C554E] mt-1 flex flex-wrap items-center gap-2">
                        <span>{place.namePl}</span>
                        <span aria-hidden="true">·</span>
                        <span>{PLACE_TYPE_LABELS[place.type]}</span>
                        <span aria-hidden="true">·</span>
                        <CategoryMetadata categories={place.categories} />
                      </div>

                      <p className="text-sm text-[#292524] mt-3 leading-relaxed">
                        {place.description.presentation}
                      </p>

                      {place.verificationNote && (
                        <p className="text-xs text-[#7C4A03] mt-2">
                          Nota di verifica: {place.verificationNote}
                        </p>
                      )}

                      {/* Informazioni essenziali visibili anche nella stampa della città */}
                      <p className="text-xs text-[#5C554E] mt-3 pt-3 border-t border-[#EFEAE0]">
                        <strong className="text-[#1C1917]">Visita:</strong>{' '}
                        {place.practical.recommendedTime} ·{' '}
                        {place.practical.locationAndAccess}
                      </p>
                    </div>

                    <div className="no-print flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ view: 'place', placeId: place.id })
                        }
                        className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                      >
                        Apri scheda completa (6 sezioni + info pratiche) →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Località vicine */}
      {nearbyCities.length > 0 && (
        <section className="border-t border-[#E2DBD0] pt-8 print-break-avoid">
          <h2 className="font-editorial text-xl font-bold text-[#1C1917] mb-4">
            Località vicine da abbinare
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {nearbyCities.map((nc) => (
              <button
                key={nc.id}
                type="button"
                onClick={() => onNavigate({ view: 'city', cityId: nc.id })}
                className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-4 transition-colors cursor-pointer"
              >
                <div className="text-xs text-[#5C554E]">
                  {VOIVODESHIP_BY_ID[nc.voivodeshipId]?.nameIt}
                </div>
                <div className="font-editorial font-bold text-base text-[#1C1917] mt-0.5">
                  {nc.nameIt}
                </div>
                <div className="text-xs text-[#5C554E] mt-1">
                  {nc.recommendedDuration}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

interface PlaceDetailViewProps {
  placeId: string;
  onNavigate: (route: ViewRoute) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  tripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

export function PlaceDetailView({
  placeId,
  onNavigate,
  isFavorite,
  onToggleFavorite,
  tripDays,
  onAddToTrip,
}: PlaceDetailViewProps) {
  const place = PLACE_BY_ID[placeId];
  const [selectedDayId, setSelectedDayId] = useState(tripDays[0]?.id || '');
  const [addedConfirm, setAddedConfirm] = useState(false);

  if (!place) {
    return (
      <div className="py-12 text-center">
        <p className="text-base text-[#5C554E]">Scheda non trovata.</p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'explore' })}
          className="mt-4 text-sm font-semibold text-[#8B1E2B] hover:underline"
        >
          Torna a Esplora la Polonia
        </button>
      </div>
    );
  }

  const city = CITY_BY_ID[place.cityId];
  const voiv = VOIVODESHIP_BY_ID[place.voivodeshipId];
  const nearbyPlaces = (place.nearbyPlaceIds ?? [])
    .map((id) => PLACE_BY_ID[id])
    .filter(Boolean);

  const handleAddPlace = () => {
    onAddToTrip('place', place.id, selectedDayId || tripDays[0]?.id);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 2200);
  };

  return (
    <article className="print-container space-y-10">
      {/* Intestazione dedicata stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Scheda Monumento e Località</span>
          <span>
            {place.nameIt} ({place.namePl})
          </span>
        </div>
      </div>

      {/* Breadcrumb e azioni */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-[#5C554E]">
          {voiv && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'voivodeship',
                    voivodeshipId: voiv.id,
                  })
                }
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                {voiv.nameIt}
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          {city && (
            <>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'city', cityId: city.id })}
                className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
              >
                {city.nameIt}
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-[#1C1917] font-medium truncate max-w-[260px]">
            {place.nameIt}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-sm font-medium transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Nei preferiti' : 'Salva nei preferiti'}</span>
          </button>

          <div className="inline-flex items-center border border-[#D8D0C3] bg-white rounded-sm overflow-hidden">
            {tripDays.length > 1 && (
              <select
                aria-label="Giorno del viaggio"
                value={selectedDayId || tripDays[0]?.id}
                onChange={(e) => setSelectedDayId(e.target.value)}
                className="px-2 py-1.5 text-xs bg-white border-r border-[#E2DBD0] text-[#1C1917]"
              >
                {tripDays.map((d) => (
                  <option key={d.id} value={d.id}>
                    Giorno {d.dayNumber}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={handleAddPlace}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#8B1E2B] hover:bg-[#FAF8F4] cursor-pointer"
            >
              {addedConfirm ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aggiunto</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aggiungi al mio viaggio</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stampa scheda PDF</span>
          </button>
        </div>
      </div>

      {/* Identificazione e valutazione turistica */}
      <header className="border-b border-[#E2DBD0] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <StarBadge stars={place.stars} />
            {place.unesco && <UnescoInsignia />}
            {place.verificationNote && (
              <VerificationNotice note={place.verificationNote} />
            )}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] leading-tight [text-wrap:balance] flex flex-wrap items-baseline gap-2.5">
            <span>{place.nameIt}</span>
            {place.stars > 0 && (
              <span className="text-2xl text-[#8B1E2B]" aria-hidden="true">
                {place.stars === 2 ? '★★' : '★'}
              </span>
            )}
          </h1>

          <p className="text-sm sm:text-base text-[#5C554E] font-medium">
            Denominazione polacca: <span className="text-[#1C1917]">{place.namePl}</span>
          </p>

          {place.verificationNote && (
            <div className="bg-[#FDF7E7] border border-[#E6CE91] rounded-sm p-3.5 text-xs sm:text-sm text-[#6B4205] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong>Voce segnalata come “da verificare”:</strong>{' '}
                {place.verificationNote}
              </div>
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-3 border-t border-[#E2DBD0] text-sm">
            <div>
              <dt className="text-xs text-[#5C554E]">Zona o quartiere</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">{place.zone}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C554E]">Tipologia</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">
                {PLACE_TYPE_LABELS[place.type]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C554E]">Categorie</dt>
              <dd className="mt-0.5">
                <CategoryMetadata categories={place.categories} />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C554E]">Località e voivodato</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">
                {city?.nameIt} · {voiv?.nameIt}
              </dd>
            </div>
          </dl>

          {place.unesco && (
            <div className="bg-[#F4F7FA] border border-[#CED9E5] rounded-sm p-4 text-xs sm:text-sm space-y-1">
              <p className="font-semibold text-[#1E3A5F]">
                Patrimonio Mondiale UNESCO ({place.unesco.year})
              </p>
              <p className="text-[#1C1917] font-medium">
                {place.unesco.officialName}
              </p>
              <p className="text-[#433E39]">{place.unesco.criterion}</p>
              {place.unesco.transnational && (
                <p className="text-[#1E3A5F]">{place.unesco.transnational}</p>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-4">
          {(() => {
            const media = resolveEntityMedia('place', place.id, place);
            return (
              <PhotoGallery
                mainPhoto={media.mainPhoto}
                galleryPhotos={media.galleryPhotos}
                instagramUrl={media.instagramUrl}
                titleIt={place.nameIt}
                titlePl={place.namePl}
                subtitle={place.zone}
                type={place.type}
                categories={place.categories}
                aspectClass="responsive-frame"
              />
            );
          })()}
        </div>
      </header>

      {/* Scheda dettagliata in 6 sezioni editoriali */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[#8B1E2B] mb-2">
              01. Descrizione generale
            </h2>
            <p className="drop-cap text-base text-[#292524] leading-relaxed">
              {place.description.presentation}
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-bold text-[#8B1E2B] mb-2">
              02. Storia
            </h2>
            <p className="text-base text-[#292524] leading-relaxed">
              {place.description.historicalContext}
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-bold text-[#8B1E2B] mb-3">
              03. Cosa vedere all’interno o nei dintorni
            </h2>
            {place.highlights && place.highlights.length >= 3 ? (
              <ul className="space-y-4">
                {place.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid"
                  >
                    <h3 className="font-editorial text-base font-bold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#292524] mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-3 text-base text-[#292524] leading-relaxed">
                <p>{place.description.artAndArchitecture}</p>
                <p>{place.description.visitExperience}</p>
                {place.galleryNotes && place.galleryNotes.length > 0 && (
                  <ul className="space-y-2.5 pt-2">
                    {place.galleryNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 text-sm"
                      >
                        <strong className="text-[#1C1917]">{note.title}:</strong>{' '}
                        {note.detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-editorial text-xl font-bold text-[#8B1E2B] mb-2">
              04. Come raggiungerlo e tempo consigliato per la visita
            </h2>
            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 space-y-2.5 text-sm sm:text-base text-[#292524]">
              <p>
                <strong className="text-[#1C1917]">Accesso:</strong>{' '}
                {place.practical.locationAndAccess}
              </p>
              <p>
                <strong className="text-[#1C1917]">Trasporti pubblici:</strong>{' '}
                {place.practical.publicTransport}
              </p>
              <p>
                <strong className="text-[#1C1917]">Tempo consigliato:</strong>{' '}
                {place.practical.recommendedTime}
              </p>
            </div>
          </div>

          {place.curiosities && place.curiosities.length > 0 && (
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#8B1E2B] mb-2">
                06. Curiosità
              </h2>
              <ul className="space-y-2.5 bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 text-sm sm:text-base text-[#292524] leading-relaxed list-disc pl-8">
                {place.curiosities.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Colonna laterale: 05. Consigli pratici */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-5 sm:p-6 space-y-4 print-break-avoid">
            <h2 className="font-editorial text-xl font-bold text-[#1C1917] border-b border-[#E2DBD0] pb-2.5">
              05. Consigli pratici
            </h2>

            {place.practical.practicalSummary && (
              <p className="text-sm text-[#292524] leading-relaxed bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3.5">
                {place.practical.practicalSummary}
              </p>
            )}

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Tempo consigliato</p>
                  <p className="text-[#433E39]">{place.practical.recommendedTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Posizione e accesso</p>
                  <p className="text-[#433E39]">{place.practical.locationAndAccess}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Train className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Trasporti pubblici</p>
                  <p className="text-[#433E39]">{place.practical.publicTransport}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Orari generali</p>
                  <p className="text-[#433E39]">{place.practical.openingHoursNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Biglietti e gratuità</p>
                  <p className="text-[#433E39]">{place.practical.ticketsNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Accessibility className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Accessibilità</p>
                  <p className="text-[#433E39]">{place.practical.accessibility}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E2DBD0]">
                <p className="font-semibold text-[#1C1917]">Suggerimenti di visita</p>
                <p className="text-[#433E39] mt-0.5 leading-relaxed">
                  {place.practical.tips}
                </p>
              </div>

              {place.practical.limitations && (
                <div className="flex items-start gap-2 bg-[#FAF8F4] border border-[#E2DBD0] p-3 rounded-sm text-xs text-[#433E39]">
                  <AlertCircle className="w-4 h-4 text-[#8B1E2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{place.practical.limitations}</span>
                </div>
              )}

              {place.practical.officialSite && (
                <div className="pt-1">
                  <a
                    href={place.practical.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2B] hover:underline"
                  >
                    <span>Sito ufficiale: {place.practical.officialSite}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <p className="text-[11px] text-[#5C554E] border-t border-[#E2DBD0] pt-3 italic">
              Orari, tariffe e aperture stagionali sono indicativi: verificare sul sito ufficiale prima della visita.
            </p>
          </div>
        </aside>
      </section>

      {/* Località vicine */}
      {nearbyPlaces.length > 0 && (
        <section className="border-t border-[#E2DBD0] pt-8 print-break-avoid">
          <h2 className="font-editorial text-xl font-bold text-[#1C1917] mb-4">
            Località e monumenti vicini
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {nearbyPlaces.map((np) => (
              <button
                key={np.id}
                type="button"
                onClick={() => onNavigate({ view: 'place', placeId: np.id })}
                className="text-left bg-white border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-4 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <StarBadge stars={np.stars} compact />
                  {np.unesco && <UnescoInsignia compact />}
                </div>
                <div className="font-editorial font-bold text-base text-[#1C1917]">
                  {np.nameIt}
                </div>
                <div className="text-xs text-[#5C554E] mt-1">
                  {CITY_BY_ID[np.cityId]?.nameIt} · {np.practical.recommendedTime}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
