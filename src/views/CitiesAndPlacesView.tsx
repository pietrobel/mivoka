import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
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
import { useGuide } from '../state/guideStore';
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
import { CityTouristMap } from '../components/CityTouristMap';
import { CityGuideReader } from '../components/CityGuideReader';
import { resolveEntityMedia } from '../data/photos';
import { PolishNameInline } from '../components/PolishNameBadge';
import { matchesSearchQuery } from '../utils/searchMatch';

const LEGACY_PLACE_ALIASES: Record<string, string> = {
  'krk-castello-wawel': 'krk-wawel',
  'wro-rynek-municipio': 'wro-rynek',
};

export function CitiesIndexView({
  initialVoivodeshipId,
  onNavigate,
}: {
  initialVoivodeshipId?: string;
  onNavigate: (route: ViewRoute) => void;
}) {
  const { activeCountry, cities, voivodeships, voivodeshipById, getPlacesByCity } =
    useGuide();
  const [filterVoiv, setFilterVoiv] = useState(initialVoivodeshipId || '');

  React.useEffect(() => {
    setFilterVoiv(initialVoivodeshipId || '');
  }, [initialVoivodeshipId, activeCountry.id]);

  const filtered = useMemo(() => {
    const list = filterVoiv
      ? cities.filter((c) => c.voivodeshipId === filterVoiv)
      : cities;
    return [...list].sort((a, b) => a.nameIt.localeCompare(b.nameIt, 'it'));
  }, [cities, filterVoiv]);

  return (
    <div className="lg:h-full flex flex-col gap-3 min-h-0">
      <header className="shrink-0 border-b border-[#E2DBD0] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8B1E2B]">
            Atlante urbano e naturalistico
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917]">
            Città e località · {activeCountry.nameIt} ({filtered.length})
          </h1>
        </div>

        <div className="shrink-0">
          <label htmlFor="cities-voiv-filter" className="sr-only">
            Filtra per {activeCountry.regionUnitSingular}
          </label>
          <select
            id="cities-voiv-filter"
            value={filterVoiv}
            onChange={(e) => setFilterVoiv(e.target.value)}
            className="text-xs sm:text-sm bg-white border border-[#D8D0C3] rounded-sm px-3 py-1.5 text-[#1C1917]"
          >
            <option value="">
              Tutti ({voivodeships.length} {activeCountry.regionUnitPlural}) · {cities.length}
            </option>
            {voivodeships.map((v) => (
              <option key={v.id} value={v.id}>
                {v.nameIt} ({v.namePl})
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="flex-1 min-h-0 lg:overflow-y-auto mivoka-scroll pr-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 pb-2">
          {filtered.map((city) => {
            const cityPlaceIds = new Set([
              ...city.zones.flatMap((z) => z.placeIds),
              ...getPlacesByCity(city.id).map((p) => p.id),
            ]);
            const totalPlaces = cityPlaceIds.size;
            const voiv = voivodeshipById[city.voivodeshipId];
            const cityMedia = resolveEntityMedia('city', city.id, city);
            return (
              <article
                key={city.id}
                className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 flex flex-col justify-between gap-3 hover:border-[#8B1E2B] transition-colors"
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
                  <div className="mt-2.5 text-[11px] text-[#5C554E] flex flex-wrap items-center gap-1.5">
                    <span>{voiv?.nameIt}</span>
                  </div>
                  <h2 className="font-editorial text-lg font-bold text-[#1C1917] mt-0.5 flex flex-wrap items-baseline gap-1.5">
                    <span>{city.nameIt}</span>
                    <PolishNameInline
                      namePl={city.namePl}
                      nameIt={city.nameIt}
                      size="xs"
                    />
                  </h2>
                  <p className="text-xs text-[#292524] mt-1.5 leading-relaxed line-clamp-2">
                    {city.overview}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E2DBD0] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#5C554E]">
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
    </div>
  );
}

interface CityDetailViewProps {
  cityId: string;
  initialTab?: 'overview' | 'map' | 'places' | 'reader';
  readerPage?: number;
  readerPlaceId?: string;
  onNavigate: (route: ViewRoute) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  tripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

export function CityDetailView({
  cityId,
  initialTab,
  readerPage,
  readerPlaceId,
  onNavigate,
  isFavorite,
  onToggleFavorite,
  tripDays,
  onAddToTrip,
}: CityDetailViewProps) {
  const { activeCountry, cityById, placeById, voivodeshipById, getPlacesByCity } =
    useGuide();
  const city = cityById[cityId];
  const [cityTab, setCityTab] = useState<'overview' | 'map' | 'places' | 'reader'>(
    initialTab || 'overview'
  );
  const [selectedDayId, setSelectedDayId] = useState(tripDays[0]?.id || '');
  const [addedConfirm, setAddedConfirm] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryType[]>([]);
  const [selectedStar, setSelectedStar] = useState<StarRating | null>(null);
  const [onlyUnesco, setOnlyUnesco] = useState(false);
  const [focusMapPlaceId, setFocusMapPlaceId] = useState<string | null>(null);

  React.useEffect(() => {
    setCityTab(initialTab || 'overview');
    setCityQuery('');
    setSelectedCategories([]);
    setSelectedStar(null);
    setOnlyUnesco(false);
    setFocusMapPlaceId(null);
  }, [cityId, initialTab, readerPage, readerPlaceId]);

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
        const p = placeById[pid];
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
  }, [city, placeById, getPlacesByCity]);

  const totalCityPlaces = useMemo(
    () => mergedZones.reduce((acc, z) => acc + z.places.length, 0),
    [mergedZones]
  );

  const filteredZones = useMemo(() => {
    const trimmedQuery = cityQuery.trim();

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
          if (trimmedQuery) {
            const matched = matchesSearchQuery(trimmedQuery, [
              p.nameIt,
              p.namePl,
              p.zone,
              city?.nameIt,
              city?.namePl,
              p.description.presentation,
            ]);
            if (!matched) return false;
          }
          return true;
        });
        return { ...z, places };
      })
      .filter((z) => z.places.length > 0);
  }, [mergedZones, city, cityQuery, selectedCategories, selectedStar, onlyUnesco]);

  const orderedCityPlaces = useMemo(
    () => mergedZones.flatMap((z) => z.places),
    [mergedZones]
  );

  const placeNumberMap = useMemo(() => {
    const map = new Map<string, number>();
    orderedCityPlaces.forEach((p, idx) => map.set(p.id, idx + 1));
    return map;
  }, [orderedCityPlaces]);

  const filteredPlaceIds = useMemo(
    () => new Set(filteredZones.flatMap((z) => z.places.map((p) => p.id))),
    [filteredZones]
  );

  const handleLocateOnMap = (placeId: string) => {
    setFocusMapPlaceId(placeId);
    setCityTab('map');
  };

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

  const voiv = voivodeshipById[city.voivodeshipId];
  const nearbyCities = city.nearbyIds
    .map((id) => cityById[id])
    .filter(Boolean);

  const handleAddCity = () => {
    onAddToTrip('city', city.id, selectedDayId || tripDays[0]?.id);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 2200);
  };

  return (
    <article className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-8">
      {/* Intestazione dedicata alla stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Guida Turistica · {activeCountry.nameIt}</span>
          <span>
            {city.nameIt} ({city.namePl}) · {voiv?.nameIt}
          </span>
        </div>
      </div>

      {/* Intestazione compatta con breadcrumb, titolo, tabs 16:9 e azioni */}
      <div className="no-print shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-4 py-2.5 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-[#5C554E]">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'cities' })}
              className="hover:text-[#8B1E2B] hover:underline cursor-pointer"
            >
              Città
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
            <span className="text-[#D6CEC2] mx-1" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span>{city.recommendedDuration}</span>
            </span>
            {city.isMajorHub && (
              <>
                <span className="text-[#D6CEC2] mx-1" aria-hidden="true">·</span>
                <span className="font-semibold text-[#8B1E2B]">Grande città</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`inline-flex items-center gap-1 px-2.5 py-1 border rounded-sm font-medium transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                  : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Preferito' : 'Preferiti'}</span>
            </button>

            <div className="inline-flex items-center border border-[#D8D0C3] bg-white rounded-sm overflow-hidden">
              {tripDays.length > 1 && (
                <select
                  aria-label="Seleziona giornata di viaggio"
                  value={selectedDayId || tripDays[0]?.id}
                  onChange={(e) => setSelectedDayId(e.target.value)}
                  className="px-2 py-1 text-xs bg-white border-r border-[#E2DBD0] text-[#1C1917]"
                >
                  {tripDays.map((d) => (
                    <option key={d.id} value={d.id}>
                      G{d.dayNumber}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={handleAddCity}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#8B1E2B] hover:bg-[#FAF8F4] cursor-pointer"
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
              className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.25rem] bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
            >
              <Printer className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
              <span>Stampa / Salva PDF</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[0.75rem] pt-[0.25rem] border-t border-[#EFEAE0]">
          <div className="flex flex-wrap items-baseline gap-x-[0.625rem] gap-y-[0.25rem]">
            <h1 className="font-editorial text-[1.5rem] sm:text-[1.875rem] font-bold text-[#1C1917] leading-none">
              {city.nameIt}
            </h1>
            <PolishNameInline
              namePl={city.namePl}
              nameIt={city.nameIt}
              size="md"
            />
          </div>

          <div className="flex flex-wrap items-center gap-[0.5rem] w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setCityTab('reader')}
              className="touch-target lg:min-h-[2.25rem] inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold bg-[#1C1917] text-white hover:bg-[#3A3532] rounded-sm transition-colors cursor-pointer"
            >
              <BookOpen className="w-[0.9375rem] h-[0.9375rem]" aria-hidden="true" />
              <span>Leggi come guida</span>
            </button>

            <div className="inline-flex flex-wrap border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4]">
              <button
                type="button"
                onClick={() => setCityTab('overview')}
                className={`touch-target lg:min-h-[2.25rem] px-[0.625rem] sm:px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                  cityTab === 'overview'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                Panoramica
              </button>
              {orderedCityPlaces.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCityTab('map')}
                  className={`touch-target lg:min-h-[2.25rem] px-[0.625rem] sm:px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                    cityTab === 'map'
                      ? 'bg-[#8B1E2B] text-white'
                      : 'text-[#292524] hover:bg-white'
                  }`}
                >
                  Mappa ({orderedCityPlaces.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setCityTab('places')}
                className={`touch-target lg:min-h-[2.25rem] px-[0.625rem] sm:px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                  cityTab === 'places'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                Schede luoghi ({totalCityPlaces})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modalità lettore a pagine stile guida Touring */}
      {cityTab === 'reader' && (
        <CityGuideReader
          city={city}
          voivodeship={voiv}
          zones={mergedZones}
          placeNumberMap={placeNumberMap}
          initialPage={readerPage}
          initialPlaceId={readerPlaceId}
          onCloseToCity={() => setCityTab('places')}
          onOpenPlace={(placeId, pageNumber) =>
            onNavigate({
              view: 'place',
              placeId,
              returnToReader: {
                cityId: city.id,
                pageIndex: pageNumber,
                placeId,
              },
            })
          }
        />
      )}

      {/* Impaginato dedicato Stampa / Salva PDF (formato A4, 2 colonne stile Touring, senza menu/mappe/pulsanti) */}
      <section className="hidden print-only space-y-[1rem] text-black">
        <header className="border-b-[0.125rem] border-[#1C1917] pb-[0.5rem] mb-[0.75rem]">
          <p className="text-[0.6875rem] uppercase tracking-widest text-[#333333]">
            Mivoka — Guida · {activeCountry.nameIt} {voiv ? `· ${voiv.nameIt}` : ''} · {city.recommendedDuration}
          </p>
          <h1 className="text-[1.75rem] font-bold tracking-tight text-black leading-tight mt-[0.125rem]">
            {city.nameIt} <span className="font-normal italic font-editorial text-[1.125rem]">({city.namePl})</span>
          </h1>
        </header>

        <div className="print-touring-columns">
          <div className="print-break-avoid border-b border-[#1C1917] pb-[0.625rem] mb-[0.75rem] space-y-[0.375rem]">
            <p className="font-editorial text-[0.9375rem] leading-relaxed">{city.overview}</p>
            <p className="font-editorial text-[0.8125rem] leading-relaxed">
              <strong className="font-sans">Posizione geografica:</strong> {city.geography}
            </p>
            {city.practicalCity && (
              <div className="border-t border-[#D6CEC2] pt-[0.375rem] mt-[0.375rem] space-y-[0.2rem] text-[0.75rem] leading-snug font-editorial">
                <p><strong className="font-sans">Come arrivare:</strong> {city.practicalCity.gettingThere}</p>
                <p><strong className="font-sans">Trasporti urbani:</strong> {city.practicalCity.localTransport}</p>
                <p><strong className="font-sans">Quartieri principali:</strong> {city.practicalCity.neighborhoods}</p>
                <p><strong className="font-sans">Gastronomia locale:</strong> {city.practicalCity.gastronomy}</p>
                <p><strong className="font-sans">Pass e consigli pratici:</strong> {city.practicalCity.cityCardOrTips}</p>
              </div>
            )}
          </div>

          {mergedZones.map((zone, zIdx) => (
            <div key={`print-zone-${zone.id}`} className="mb-[0.875rem]">
              <div className="print-break-avoid border-b border-[#433E39] pb-[0.25rem] mb-[0.5rem]">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wider">
                  Zona {String(zIdx + 1).padStart(2, '0')}
                  {zone.subtitle ? ` · ${zone.subtitle}` : ''}
                </p>
                <h2 className="text-[1.0625rem] font-bold leading-snug">{zone.title}</h2>
                <p className="font-editorial text-[0.8125rem] leading-relaxed mt-[0.125rem]">
                  {zone.description}
                </p>
              </div>

              <div className="space-y-[0.5rem]">
                {zone.places.map((place) => (
                  <article
                    key={`print-place-${place.id}`}
                    className="print-break-avoid print-card rounded-sm p-[0.5rem] space-y-[0.25rem]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-[0.25rem]">
                      <div className="flex items-center gap-[0.375rem]">
                        <span className="font-mono tabular-nums text-[0.6875rem] font-bold border border-black px-[0.25rem]">
                          #{placeNumberMap.get(place.id)}
                        </span>
                        <StarBadge stars={place.stars} compact />
                      </div>
                      <div className="flex flex-wrap items-center gap-[0.25rem]">
                        {place.unesco && <UnescoInsignia compact />}
                        {place.verificationNote && (
                          <VerificationNotice note={place.verificationNote} compact />
                        )}
                      </div>
                    </div>

                    <h3 className="text-[0.9375rem] font-bold leading-snug">
                      {place.nameIt}
                      {place.stars > 0 && (
                        <span className="ml-[0.25rem]" aria-hidden="true">
                          {place.stars === 2 ? '★★' : '★'}
                        </span>
                      )}
                    </h3>

                    <p className="text-[0.6875rem] text-black">
                      <span className="italic">{place.namePl}</span> · {PLACE_TYPE_LABELS[place.type]} ·{' '}
                      <CategoryMetadata categories={place.categories} />
                    </p>

                    <p className="font-editorial text-[0.8125rem] leading-relaxed">
                      {place.description.presentation}
                    </p>

                    {place.verificationNote && (
                      <p className="font-editorial text-[0.75rem] italic">
                        Nota di verifica: {place.verificationNote}
                      </p>
                    )}

                    <p className="text-[0.6875rem] border-t border-[#D6CEC2] pt-[0.2rem]">
                      Tempo consigliato: {place.practical.recommendedTime}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tab 1: Panoramica, Galleria, Storia e Dintorni (nascosta in stampa per lasciare spazio al formato lettore) */}
      <div
        className={`no-print ${
          cityTab === 'overview'
            ? 'flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch'
            : 'hidden'
        }`}
      >
        <div className="lg:col-span-6 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible">
          <div className="hidden print-only border-b border-[#E2DBD0] pb-4">
            <h1 className="font-editorial text-4xl font-bold text-[#1C1917]">{city.nameIt}</h1>
            <p className="text-sm text-[#5C554E]">{city.namePl} · {voiv?.nameIt} · {city.recommendedDuration}</p>
          </div>

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 space-y-2.5">
            <p className="text-sm sm:text-base text-[#292524] leading-relaxed font-medium">
              {city.overview}
            </p>
            <p className="text-xs sm:text-sm text-[#433E39] bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
              <strong className="text-[#1C1917]">Posizione geografica:</strong>{' '}
              {city.geography}
            </p>
          </div>

          {orderedCityPlaces.length > 0 && (
            <div className="bg-[#FAF4EC] border border-[#D8D0C3] rounded-sm p-4 space-y-2.5 print-break-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-base font-bold text-[#1C1917]">
                  Monumenti e luoghi di {city.nameIt} ({totalCityPlaces} schede)
                </h2>
                <button
                  type="button"
                  onClick={() => setCityTab('places')}
                  className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                >
                  Apri tutte le {totalCityPlaces} schede →
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {orderedCityPlaces.slice(0, 8).map((p) => (
                  <button
                    key={`quick-${p.id}`}
                    type="button"
                    onClick={() => onNavigate({ view: 'place', placeId: p.id })}
                    className="text-left px-2.5 py-1.5 text-xs bg-white border border-[#D8D0C3] hover:border-[#8B1E2B] hover:text-[#8B1E2B] rounded-sm transition-colors cursor-pointer"
                  >
                    <span className="font-medium">{p.nameIt}</span>
                    {p.stars > 0 && (
                      <span className="ml-1 text-[#8B1E2B] font-bold" aria-hidden="true">
                        {p.stars === 2 ? '★★' : '★'}
                      </span>
                    )}
                  </button>
                ))}
                {orderedCityPlaces.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setCityTab('places')}
                    className="px-2.5 py-1.5 text-xs font-semibold bg-[#8B1E2B] text-white rounded-sm hover:bg-[#6D1520] transition-colors cursor-pointer"
                  >
                    + altre {orderedCityPlaces.length - 8} schede →
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 space-y-2.5">
            <h2 className="font-editorial text-lg font-bold text-[#1C1917]">
              Profilo storico
            </h2>
            {city.historyIntro.map((para, idx) => (
              <p
                key={idx}
                className={`text-sm text-[#292524] leading-relaxed ${
                  idx === 0 ? 'drop-cap' : ''
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible print:mt-4">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-3">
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

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
            <h2 className="font-editorial text-base font-bold text-[#1C1917] mb-2">
              Caratteristiche distintive
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#292524] leading-relaxed list-disc pl-5">
              {city.distinctiveTraits.map((trait, i) => (
                <li key={i}>{trait}</li>
              ))}
            </ul>
          </div>

          {city.practicalCity && (
            <section className="bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm p-4 space-y-2.5 print-break-avoid">
              <div className="flex items-center gap-2 border-b border-[#E2DBD0] pb-2">
                <Train className="w-4 h-4 text-[#8B1E2B] shrink-0" aria-hidden="true" />
                <h2 className="font-editorial text-base font-bold text-[#1C1917]">
                  Guida pratica alla grande città — {city.nameIt}
                </h2>
              </div>
              <dl className="space-y-2 text-xs sm:text-sm text-[#292524] leading-relaxed">
                <div>
                  <dt className="font-semibold text-[#1C1917]">Come arrivare (treni e aeroporti)</dt>
                  <dd className="text-[#433E39]">{city.practicalCity.gettingThere}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1C1917]">Muoversi in città</dt>
                  <dd className="text-[#433E39]">{city.practicalCity.localTransport}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1C1917]">Quartieri e orientamento</dt>
                  <dd className="text-[#433E39]">{city.practicalCity.neighborhoods}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1C1917]">Specialità gastronomiche locali</dt>
                  <dd className="text-[#433E39]">{city.practicalCity.gastronomy}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1C1917]">Biglietti cumulativi e consigli</dt>
                  <dd className="text-[#433E39]">{city.practicalCity.cityCardOrTips}</dd>
                </div>
              </dl>
            </section>
          )}

          {nearbyCities.length > 0 && (
            <div className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 print-break-avoid">
              <h2 className="font-editorial text-sm font-bold text-[#1C1917] mb-2">
                Località vicine da abbinare
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {nearbyCities.map((nc) => (
                  <div
                    key={nc.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate({ view: 'city', cityId: nc.id })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onNavigate({ view: 'city', cityId: nc.id });
                      }
                    }}
                    className="text-left bg-[#FAF8F4] border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-2.5 transition-colors cursor-pointer"
                  >
                    <div className="font-editorial font-bold text-xs text-[#1C1917] flex flex-wrap items-baseline gap-1">
                      <span>{nc.nameIt}</span>
                      <PolishNameInline
                        namePl={nc.namePl}
                        nameIt={nc.nameIt}
                        size="xs"
                      />
                    </div>
                    <div className="text-[11px] text-[#5C554E] mt-0.5">
                      {voivodeshipById[nc.voivodeshipId]?.nameIt} · {nc.recommendedDuration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tab 2: Mappa turistica interattiva della città (sempre nascosta in stampa) */}
      {orderedCityPlaces.length > 0 && (
        <section
          id="city-tourist-map"
          className={`no-print ${
            cityTab === 'map'
              ? 'flex-1 min-h-0 flex flex-col'
              : 'hidden'
          }`}
        >
          <CityTouristMap
            city={city}
            places={orderedCityPlaces}
            placeNumbers={placeNumberMap}
            activePlaceIds={filteredPlaceIds}
            focusPlaceId={focusMapPlaceId}
            fitViewport
            onOpenPlace={(placeId) => onNavigate({ view: 'place', placeId })}
            onAddPlaceToTrip={(placeId) =>
              onAddToTrip('place', placeId, selectedDayId || tripDays[0]?.id)
            }
          />
        </section>
      )}

      {/* Tab 3: Luoghi di interesse per zone geografiche */}
      <section
        className={`no-print ${
          cityTab === 'places'
            ? 'flex-1 min-h-0 flex flex-col gap-3'
            : 'hidden'
        }`}
      >
        {/* Barra filtri e salto zone compatta */}
        {totalCityPlaces > 2 && (
          <div className="no-print shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-3 py-2.5 space-y-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {totalCityPlaces > 4 && (
                <div className="relative flex-1 min-w-[12.5rem] max-w-xs">
                  <Search
                    className="w-3.5 h-3.5 text-[#787067] absolute left-2.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder={`Filtra in ${city.nameIt}...`}
                    className="w-full pl-8 pr-2.5 py-1 text-xs bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[#1C1917] focus:outline-none focus:border-[#8B1E2B]"
                  />
                </div>
              )}

              {(['storico', 'artistico', 'religioso', 'ambientale'] as CategoryType[]).map(
                (cat) => {
                  const active = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`px-2 py-1 rounded-sm border transition-colors cursor-pointer ${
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

              {[
                { val: 2 as StarRating, label: '★★ Imperdibili' },
                { val: 1 as StarRating, label: '★ Consigliati' },
                { val: 0 as StarRating, label: 'Senza stelle' },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() =>
                    setSelectedStar((prev) => (prev === item.val ? null : item.val))
                  }
                  className={`px-2 py-1 rounded-sm border transition-colors cursor-pointer ${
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
                className={`px-2 py-1 rounded-sm border transition-colors cursor-pointer ${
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
                  Azzera
                </button>
              )}
            </div>

            {mergedZones.length > 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#EFEAE0]">
                {mergedZones.map((z) => (
                  <a
                    key={`jump-${z.id}`}
                    href={`#zone-${z.id}`}
                    className="px-2 py-0.5 bg-[#FAF8F4] border border-[#D8D0C3] rounded-sm text-[11px] text-[#433E39] hover:border-[#8B1E2B] hover:text-[#8B1E2B]"
                  >
                    {z.title} ({z.places.length})
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex-1 min-h-0 lg:overflow-y-auto mivoka-scroll space-y-6 pr-1 print:overflow-visible">
          {filteredZones.length === 0 ? (
            <div className="bg-white border border-[#E2DBD0] rounded-sm p-6 text-sm text-[#5C554E]">
              Nessun luogo di {city.nameIt} corrisponde ai filtri selezionati.
            </div>
          ) : (
            filteredZones.map((zone, zIdx) => (
              <div key={zone.id} id={`zone-${zone.id}`} className="space-y-3">
                <div className="border-b border-[#E2DBD0] pb-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C554E]">
                    Zona {String(zIdx + 1).padStart(2, '0')}
                    {zone.subtitle ? ` · ${zone.subtitle}` : ''}
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#1C1917] mt-0.5">
                    {zone.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#433E39] mt-1 leading-relaxed max-w-3xl">
                    {zone.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem]">
                  {zone.places.map((place) => (
                    <article
                      key={place.id}
                      className="bg-white border border-[#E2DBD0] rounded-sm p-4 flex flex-col justify-between gap-3 print-break-avoid"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono tabular-nums text-[11px] font-bold px-1.5 py-0.5 bg-[#FAF8F4] border border-[#D8D0C3] text-[#8B1E2B] rounded-sm">
                              #{placeNumberMap.get(place.id)}
                            </span>
                            <StarBadge stars={place.stars} compact />
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {place.unesco && <UnescoInsignia compact />}
                            {place.verificationNote && (
                              <VerificationNotice note={place.verificationNote} compact />
                            )}
                          </div>
                        </div>

                        <h4 className="font-editorial text-lg font-bold text-[#1C1917] flex flex-wrap items-baseline gap-1.5">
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
                            <span className="text-xs text-[#8B1E2B]" aria-hidden="true">
                              {place.stars === 2 ? '★★' : '★'}
                            </span>
                          )}
                          <PolishNameInline
                            namePl={place.namePl}
                            nameIt={place.nameIt}
                            size="xs"
                          />
                        </h4>
                        <div className="text-[11px] text-[#5C554E] mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span>{PLACE_TYPE_LABELS[place.type]}</span>
                          <span aria-hidden="true">·</span>
                          <CategoryMetadata categories={place.categories} />
                        </div>

                        <p className="text-xs sm:text-sm text-[#292524] mt-2 leading-relaxed line-clamp-3 print:line-clamp-none">
                          {place.description.presentation}
                        </p>

                        {place.verificationNote && (
                          <p className="text-xs text-[#7C4A03] mt-1.5">
                            Nota di verifica: {place.verificationNote}
                          </p>
                        )}
                      </div>

                      <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFEAE0]">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'place', placeId: place.id })
                          }
                          className="text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer"
                        >
                          Apri scheda (6 sezioni) →
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLocateOnMap(place.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#433E39] hover:text-[#8B1E2B] cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sulla mappa</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </article>
  );
}

interface PlaceDetailViewProps {
  placeId: string;
  returnToReader?: {
    cityId: string;
    pageIndex: number;
    placeId: string;
  };
  onNavigate: (route: ViewRoute) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  tripDays: TripDay[];
  onAddToTrip: (type: 'city' | 'place', id: string, dayId?: string) => void;
}

export function PlaceDetailView({
  placeId,
  returnToReader,
  onNavigate,
  isFavorite,
  onToggleFavorite,
  tripDays,
  onAddToTrip,
}: PlaceDetailViewProps) {
  const { activeCountry, placeById, cityById, voivodeshipById, getPlacesByCity } =
    useGuide();
  const resolvedPlaceId = LEGACY_PLACE_ALIASES[placeId] || placeId;
  const place = placeById[resolvedPlaceId];
  const [placeTab, setPlaceTab] = useState<'story' | 'highlights' | 'practical' | 'map'>('story');
  const [selectedDayId, setSelectedDayId] = useState(tripDays[0]?.id || '');
  const [addedConfirm, setAddedConfirm] = useState(false);

  React.useEffect(() => {
    setPlaceTab('story');
  }, [placeId]);

  if (!place) {
    return (
      <div className="py-12 text-center">
        <p className="text-base text-[#5C554E]">Scheda non trovata.</p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'explore' })}
          className="mt-4 text-sm font-semibold text-[#8B1E2B] hover:underline"
        >
          Torna a Esplora {activeCountry.nameIt}
        </button>
      </div>
    );
  }

  const city = cityById[place.cityId];
  const voiv = voivodeshipById[place.voivodeshipId];
  const nearbyPlaces = (place.nearbyPlaceIds ?? [])
    .map((id) => placeById[id])
    .filter(Boolean);

  const handleAddPlace = () => {
    onAddToTrip('place', place.id, selectedDayId || tripDays[0]?.id);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 2200);
  };

  return (
    <article className="print-container lg:h-full flex flex-col gap-3 min-h-0 print:block print:h-auto print:space-y-6">
      {/* Intestazione dedicata stampa A4 */}
      <div className="hidden print-only border-b border-[#1C1917] pb-2 mb-4">
        <div className="flex justify-between text-xs text-[#5C554E]">
          <span>Mivoka — Scheda Monumento e Località</span>
          <span>
            {place.nameIt} ({place.namePl})
          </span>
        </div>
      </div>

      {/* Intestazione compatta con breadcrumb, valutazione, titolo, tabs 16:9 e azioni */}
      <div className="no-print shrink-0 bg-white border border-[#E2DBD0] rounded-sm px-[1rem] py-[0.625rem] space-y-[0.5rem]">
        <div className="flex flex-wrap items-center justify-between gap-[0.5rem] text-[0.75rem]">
          <div className="flex flex-wrap items-center gap-[0.375rem] text-[#5C554E]">
            {returnToReader && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'city',
                    cityId: returnToReader.cityId,
                    initialTab: 'reader',
                    readerPage: returnToReader.pageIndex,
                    readerPlaceId: returnToReader.placeId,
                  })
                }
                className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.25rem] mr-[0.25rem] bg-[#1C1917] text-white hover:bg-[#3A3532] rounded-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                <span>Torna al lettore</span>
              </button>
            )}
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
            <span className="text-[#1C1917] font-medium truncate max-w-[14rem]">
              {place.nameIt}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[0.375rem]">
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.25rem] border rounded-sm font-medium transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#F8EAEB] border-[#8B1E2B] text-[#8B1E2B]'
                  : 'bg-white border-[#D8D0C3] text-[#292524] hover:bg-[#F2EEE6]'
              }`}
            >
              <Heart
                className={`w-[0.875rem] h-[0.875rem] ${isFavorite ? 'fill-[#8B1E2B]' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Preferito' : 'Preferiti'}</span>
            </button>

            <div className="inline-flex items-center border border-[#D8D0C3] bg-white rounded-sm overflow-hidden">
              {tripDays.length > 1 && (
                <select
                  aria-label="Giorno del viaggio"
                  value={selectedDayId || tripDays[0]?.id}
                  onChange={(e) => setSelectedDayId(e.target.value)}
                  className="touch-target lg:min-h-[2rem] px-[0.5rem] py-[0.25rem] text-[0.75rem] bg-white border-r border-[#E2DBD0] text-[#1C1917]"
                >
                  {tripDays.map((d) => (
                    <option key={d.id} value={d.id}>
                      G{d.dayNumber}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={handleAddPlace}
                className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.25rem] text-[0.75rem] font-semibold text-[#8B1E2B] hover:bg-[#FAF8F4] cursor-pointer"
              >
                {addedConfirm ? (
                  <>
                    <Check className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                    <span>Aggiunto</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
                    <span>Al mio viaggio</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="touch-target lg:min-h-[2rem] inline-flex items-center gap-[0.25rem] px-[0.625rem] py-[0.25rem] bg-white border border-[#D8D0C3] rounded-sm font-medium text-[#292524] hover:bg-[#F2EEE6] cursor-pointer"
            >
              <Printer className="w-[0.875rem] h-[0.875rem]" aria-hidden="true" />
              <span>Stampa / Salva PDF</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1.5 border-t border-[#EFEAE0]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] leading-tight">
                {place.nameIt}
                {place.stars > 0 && (
                  <span className="text-lg text-[#8B1E2B] ml-1.5" aria-hidden="true">
                    {place.stars === 2 ? '★★' : '★'}
                  </span>
                )}
              </h1>
              <PolishNameInline
                namePl={place.namePl}
                nameIt={place.nameIt}
                size="md"
              />
              {place.unesco && <UnescoInsignia compact />}
              {place.verificationNote && (
                <VerificationNotice note={place.verificationNote} compact />
              )}
            </div>
            <p className="text-xs text-[#5C554E] truncate mt-0.5">
              {place.zone} · {PLACE_TYPE_LABELS[place.type]}
            </p>
          </div>

          <div className="inline-flex flex-wrap border border-[#D8D0C3] rounded-sm overflow-hidden bg-[#FAF8F4] shrink-0">
            <button
              type="button"
              onClick={() => setPlaceTab('story')}
              className={`touch-target lg:min-h-[2.25rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                placeTab === 'story'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-white'
              }`}
            >
              Descrizione &amp; Storia
            </button>
            <button
              type="button"
              onClick={() => setPlaceTab('highlights')}
              className={`touch-target lg:min-h-[2.25rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                placeTab === 'highlights'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-white'
              }`}
            >
              Cosa vedere &amp; Curiosità
            </button>
            <button
              type="button"
              onClick={() => setPlaceTab('practical')}
              className={`touch-target lg:min-h-[2.25rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                placeTab === 'practical'
                  ? 'bg-[#8B1E2B] text-white'
                  : 'text-[#292524] hover:bg-white'
              }`}
            >
              Accesso &amp; Consigli
            </button>
            {city && (
              <button
                type="button"
                onClick={() => setPlaceTab('map')}
                className={`touch-target lg:min-h-[2.25rem] px-[0.75rem] py-[0.375rem] text-[0.75rem] font-semibold border-l border-[#D8D0C3] transition-colors cursor-pointer ${
                  placeTab === 'map'
                    ? 'bg-[#8B1E2B] text-white'
                    : 'text-[#292524] hover:bg-white'
                }`}
              >
                Mappa
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tab 1: Foto, Metadati, 01. Descrizione generale e 02. Storia */}
      <section
        className={`${
          placeTab === 'story'
            ? 'flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch'
            : 'hidden print:block print:space-y-6'
        }`}
      >
        <div className="lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible">
          <div className="hidden print-only border-b border-[#E2DBD0] pb-4">
            <h1 className="font-editorial text-3xl font-bold text-[#1C1917]">
              {place.nameIt} {place.stars > 0 ? (place.stars === 2 ? '★★' : '★') : ''}
            </h1>
            <p className="text-sm text-[#5C554E]">
              {place.namePl} · {city?.nameIt} · {voiv?.nameIt}
            </p>
          </div>

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-3">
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

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-3.5 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <StarBadge stars={place.stars} />
              <CategoryMetadata categories={place.categories} />
            </div>
            {place.verificationNote && (
              <div className="bg-[#FDF7E7] border border-[#E6CE91] rounded-sm p-2.5 text-xs text-[#6B4205] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong>Da verificare:</strong> {place.verificationNote}
                </div>
              </div>
            )}
            {place.unesco && (
              <div className="bg-[#F4F7FA] border border-[#CED9E5] rounded-sm p-3 text-xs space-y-0.5">
                <p className="font-semibold text-[#1E3A5F]">
                  Patrimonio Mondiale UNESCO ({place.unesco.year})
                </p>
                <p className="text-[#1C1917] font-medium">{place.unesco.officialName}</p>
                <p className="text-[#433E39]">{place.unesco.criterion}</p>
                {place.unesco.transnational && (
                  <p className="text-[#1E3A5F]">{place.unesco.transnational}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-4 pr-1 print:overflow-visible print:mt-4">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5">
            <h2 className="font-editorial text-lg font-bold text-[#8B1E2B] mb-2">
              01. Descrizione generale
            </h2>
            <p className="drop-cap text-sm sm:text-base text-[#292524] leading-relaxed">
              {place.description.presentation}
            </p>
          </div>

          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5">
            <h2 className="font-editorial text-lg font-bold text-[#8B1E2B] mb-2">
              02. Storia
            </h2>
            <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
              {place.description.historicalContext}
            </p>
          </div>
        </div>
      </section>

      {/* Tab 2: 03. Cosa vedere, 06. Curiosità e Località vicine */}
      <section
        className={`${
          placeTab === 'highlights'
            ? 'flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch'
            : 'hidden print:block print:pt-4 print:space-y-4'
        }`}
      >
        <div className="lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5 space-y-4">
            <h2 className="font-editorial text-lg font-bold text-[#8B1E2B]">
              03. Cosa vedere all’interno o nei dintorni
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-1">
                  Architettura, morfologia e caratteri
                </h3>
                <p>{place.description.artAndArchitecture}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E] mb-1">
                  Esperienza di visita
                </h3>
                <p className="text-[#433E39]">{place.description.visitExperience}</p>
              </div>
            </div>

            {place.highlights && place.highlights.length > 0 && (
              <div className="pt-2 border-t border-[#E2DBD0] space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                  Punti salienti della visita
                </h3>
                <ul className="space-y-2.5">
                  {place.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3.5 print-break-avoid"
                    >
                      <h4 className="font-editorial text-sm sm:text-base font-bold text-[#1C1917]">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#292524] mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {place.galleryNotes && place.galleryNotes.length > 0 && (
              <div className="pt-2 border-t border-[#E2DBD0] space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">
                  Note e scorci consigliati
                </h3>
                <ul className="space-y-2">
                  {place.galleryNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3 text-xs sm:text-sm"
                    >
                      <strong className="text-[#1C1917]">{note.title}:</strong>{' '}
                      {note.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible">
          {place.curiosities && place.curiosities.length > 0 && (
            <div className="bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-4 sm:p-5">
              <h2 className="font-editorial text-lg font-bold text-[#8B1E2B] mb-2">
                06. Curiosità
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#292524] leading-relaxed list-disc pl-5">
                {place.curiosities.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {nearbyPlaces.length > 0 && (
            <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 print-break-avoid">
              <h2 className="font-editorial text-base font-bold text-[#1C1917] mb-2.5">
                Località e monumenti vicini
              </h2>
              <div className="space-y-2">
                {nearbyPlaces.map((np) => (
                  <div
                    key={np.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate({ view: 'place', placeId: np.id })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onNavigate({ view: 'place', placeId: np.id });
                      }
                    }}
                    className="w-full text-left bg-[#FAF8F4] border border-[#E2DBD0] hover:border-[#8B1E2B] rounded-sm p-3 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <StarBadge stars={np.stars} compact />
                      {np.unesco && <UnescoInsignia compact />}
                    </div>
                    <div className="font-editorial font-bold text-sm text-[#1C1917] flex flex-wrap items-baseline gap-1.5">
                      <span>{np.nameIt}</span>
                      <PolishNameInline
                        namePl={np.namePl}
                        nameIt={np.nameIt}
                        size="xs"
                      />
                    </div>
                    <div className="text-[11px] text-[#5C554E] mt-0.5">
                      {cityById[np.cityId]?.nameIt} · {np.practical.recommendedTime}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Tab 3: 04. Accesso e 05. Consigli pratici */}
      <section
        className={`${
          placeTab === 'practical'
            ? 'flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch'
            : 'hidden print:block print:pt-4 print:space-y-4'
        }`}
      >
        <div className="lg:col-span-5 lg:h-full lg:overflow-y-auto mivoka-scroll space-y-3 pr-1 print:overflow-visible">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5 space-y-2.5 text-sm text-[#292524]">
            <h2 className="font-editorial text-lg font-bold text-[#8B1E2B]">
              04. Come raggiungerlo e tempo consigliato
            </h2>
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

        <aside className="lg:col-span-7 lg:h-full lg:overflow-y-auto mivoka-scroll pr-1 print:overflow-visible">
          <div className="bg-white border border-[#E2DBD0] rounded-sm p-4 sm:p-5 space-y-3 print-break-avoid">
            <h2 className="font-editorial text-lg font-bold text-[#1C1917] border-b border-[#E2DBD0] pb-2">
              05. Consigli pratici
            </h2>

            {place.practical.practicalSummary && (
              <p className="text-xs sm:text-sm text-[#292524] leading-relaxed bg-[#FAF8F4] border border-[#E2DBD0] rounded-sm p-3">
                {place.practical.practicalSummary}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Tempo consigliato</p>
                  <p className="text-[#433E39]">{place.practical.recommendedTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Posizione e accesso</p>
                  <p className="text-[#433E39]">{place.practical.locationAndAccess}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Train className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Trasporti pubblici</p>
                  <p className="text-[#433E39]">{place.practical.publicTransport}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Orari generali</p>
                  <p className="text-[#433E39]">{place.practical.openingHoursNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Biglietti e gratuità</p>
                  <p className="text-[#433E39]">{place.practical.ticketsNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Accessibility className="w-4 h-4 text-[#8B1E2B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1C1917]">Accessibilità</p>
                  <p className="text-[#433E39]">{place.practical.accessibility}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2DBD0] text-xs sm:text-sm">
              <p className="font-semibold text-[#1C1917]">Suggerimenti di visita</p>
              <p className="text-[#433E39] mt-0.5 leading-relaxed">
                {place.practical.tips}
              </p>
            </div>

            {place.practical.limitations && (
              <div className="flex items-start gap-2 bg-[#FAF8F4] border border-[#E2DBD0] p-2.5 rounded-sm text-xs text-[#433E39]">
                <AlertCircle className="w-4 h-4 text-[#8B1E2B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{place.practical.limitations}</span>
              </div>
            )}

            {place.practical.officialSite && (
              <div>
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

            <p className="text-[11px] text-[#5C554E] border-t border-[#E2DBD0] pt-2 italic">
              Orari, tariffe e aperture stagionali sono indicativi: verificare sul sito ufficiale prima della visita.
            </p>
          </div>
        </aside>
      </section>

      {/* Tab 4: Mappa contestuale della città (nascosta in stampa) */}
      {city && (
        <section
          className={`no-print ${
            placeTab === 'map'
              ? 'flex-1 min-h-0 flex flex-col'
              : 'hidden'
          }`}
        >
          <CityTouristMap
            compact
            fitViewport
            city={city}
            places={(() => {
              const all = getPlacesByCity(city.id);
              if (all.length === 0) return [place];
              const byId = new Map(all.map((p) => [p.id, p]));
              const seen = new Set<string>();
              const ordered: Place[] = [];
              for (const z of city.zones) {
                for (const pid of z.placeIds) {
                  const item = byId.get(pid);
                  if (item && !seen.has(item.id)) {
                    seen.add(item.id);
                    ordered.push(item);
                  }
                }
              }
              for (const item of all) {
                if (!seen.has(item.id)) {
                  seen.add(item.id);
                  ordered.push(item);
                }
              }
              return ordered;
            })()}
            focusPlaceId={place.id}
            onOpenPlace={(pid) => onNavigate({ view: 'place', placeId: pid })}
            onOpenCityMap={() => onNavigate({ view: 'city', cityId: city.id })}
          />
        </section>
      )}
    </article>
  );
}
