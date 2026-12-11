export type CategoryType = 'storico' | 'artistico' | 'religioso' | 'ambientale';

export type StarRating = 2 | 1 | 0;

export type PlaceType =
  | 'monumento'
  | 'castello'
  | 'chiesa'
  | 'santuario'
  | 'museo'
  | 'parco-nazionale'
  | 'parco-paesaggistico'
  | 'natura'
  | 'quartiere'
  | 'piazza'
  | 'sito-storico';

export type ImageKey =
  | 'krakow-wawel'
  | 'wroclaw-rynek'
  | 'warsaw-old-town'
  | 'gdansk-motlawa'
  | 'tatra-morskie-oko'
  | 'malbork-castle';

export interface PhotoAsset {
  imageId: string;
  alt: string;
  caption?: string;
  localData?: string;
  remoteUrl: string;
  sourcePageUrl: string;
  author: string;
  license: string;
  attribution: string;
  instagramUrl?: string;
}

export interface Voivodeship {
  id: string;
  nameIt: string;
  namePl: string;
  capital: string;
  areaKm2: number;
  summary: string;
  geographyAndHistory: string[];
  territoryFeatures: string[];
  mainCities: string[];
  historicTowns: { nameIt: string; namePl?: string; note: string }[];
  castlesAndPalaces: string[];
  churchesAndSanctuaries: string[];
  museumsAndCulture: string[];
  unescoIds: string[];
  naturalParksAndReserves: string[];
  landscapes: string;
  traditionsGastronomy: string[];
  recommendedItineraryIds: string[];
  mainPhotoId?: string;
  galleryPhotoIds?: string[];
  instagramUrl?: string;
  crossRefs?: { label: string; targetVoivodeshipId: string; targetCityId?: string; targetPlaceId?: string }[];
}

export interface CityZone {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  placeIds: string[];
}

export interface CityPracticalInfo {
  gettingThere: string;
  localTransport: string;
  neighborhoods: string;
  gastronomy: string;
  cityCardOrTips: string;
}

export interface City {
  id: string;
  nameIt: string;
  namePl: string;
  voivodeshipId: string;
  lat: number;
  lon: number;
  isMajorHub?: boolean;
  featured?: boolean;
  imageKey?: ImageKey;
  imageCaption?: string;
  overview: string;
  geography: string;
  historyIntro: string[];
  distinctiveTraits: string[];
  recommendedDuration: string;
  zones: CityZone[];
  nearbyIds: string[];
  practicalCity?: CityPracticalInfo;
  mainPhotoId?: string;
  galleryPhotoIds?: string[];
  instagramUrl?: string;
}

export interface Place {
  id: string;
  cityId: string;
  voivodeshipId: string;
  nameIt: string;
  namePl: string;
  zone: string;
  type: PlaceType;
  stars: StarRating;
  categories: CategoryType[];
  verificationNote?: string;
  unesco?: {
    officialName: string;
    year: number;
    criterion: string;
    transnational?: string;
  };
  lat: number;
  lon: number;
  imageKey?: ImageKey;
  imageCaption?: string;
  galleryNotes?: { title: string; detail: string }[];
  highlights?: { title: string; detail: string }[];
  curiosities?: string[];
  description: {
    presentation: string;
    historicalContext: string;
    artAndArchitecture: string;
    visitExperience: string;
  };
  practical: {
    recommendedTime: string;
    locationAndAccess: string;
    publicTransport: string;
    openingHoursNote: string;
    ticketsNote: string;
    officialSite?: string;
    accessibility: string;
    tips: string;
    practicalSummary?: string;
    limitations?: string;
  };
  nearbyPlaceIds?: string[];
  mainPhotoId?: string;
  galleryPhotoIds?: string[];
  instagramUrl?: string;
}

export interface UnescoSite {
  id: string;
  officialNameIt: string;
  officialNamePl: string;
  officialNameEn: string;
  year: number;
  kind: 'culturale' | 'naturale';
  transnational?: string;
  voivodeshipIds: string[];
  linkedPlaceIds: string[];
  reason: string;
  description: string;
}

export interface CulturalEssay {
  id: string;
  title: string;
  topic: string;
  eraOrTheme: string;
  lead: string;
  paragraphs: string[];
  factsVsLegends?: {
    fact: string;
    legend: string;
  }[];
  relatedCityIds: string[];
  relatedPlaceIds: string[];
}

export interface ItineraryStop {
  order: number;
  cityId: string;
  placeIds?: string[];
  title: string;
  visitTime: string;
  description: string;
  geographicNote: string;
}

export interface Itinerary {
  id: string;
  title: string;
  theme: string;
  durationDays: number;
  summary: string;
  bestSeason: string;
  transportNotes: string;
  alternatives: string;
  stops: ItineraryStop[];
}

export interface TripItem {
  uid: string;
  type: 'city' | 'place';
  id: string;
  note?: string;
}

export interface TripDay {
  id: string;
  dayNumber: number;
  title: string;
  items: TripItem[];
}

export interface FavoriteEntry {
  type: 'city' | 'place' | 'voivodeship';
  id: string;
  savedAt: string;
}

export interface HistoryEntry {
  type: 'city' | 'place' | 'voivodeship';
  id: string;
  visitedAt: string;
}

export interface TripState {
  favorites: FavoriteEntry[];
  history: HistoryEntry[];
  days: TripDay[];
}

export type CountryId = 'polonia' | 'germania';

export interface OfficialResource {
  label: string;
  url: string;
}

export interface PracticalSection {
  id: string;
  title: string;
  summary: string;
  details: string[];
  table?: { col1: string; col2: string; col3?: string }[];
  note?: string;
}

export interface MapLabelPlacement {
  dx: number;
  dy: number;
  anchor: 'start' | 'end' | 'middle';
}

export interface CountryMapCapitalSpec {
  id: string;
  shortLabel?: string;
  placement: MapLabelPlacement;
}

export interface CountryMapLandmarkSpec {
  id: string;
  label: string;
  subtitle: string;
  placement: MapLabelPlacement;
  cityRouteId?: string;
}

export interface CountryMapSeaArea {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  labelX: number;
  labelY: number;
}

export interface CountryMapNeighborLabel {
  label: string;
  x: number;
  y: number;
  rotate?: number;
}

export interface CountryMapData {
  viewBox: string;
  projection: {
    originLon: number;
    originLat: number;
    cosLat: number;
    scale: number;
    offsetX: number;
    offsetY: number;
  };
  defaultCenter: [number, number];
  defaultZoom: number;
  mapTitle: string;
  mapAriaLabel: string;
  regionPaths: Record<string, { path: string; labelX: number; labelY: number }>;
  regionLabelPositions: Record<string, { x: number; y: number }>;
  seaAreas: CountryMapSeaArea[];
  neighborLabels: CountryMapNeighborLabel[];
  capitals: CountryMapCapitalSpec[];
  towns: CountryMapCapitalSpec[];
  landmarks: CountryMapLandmarkSpec[];
}

export interface CountryDescriptor {
  id: CountryId;
  nameIt: string;
  nativeName: string;
  capital: string;
  speechLang: string;
  speechLabel: string;
  localLabelShort: string;
  regionUnitSingular: string;
  regionUnitPlural: string;
  regionNavLabel: string;
  regionUnitNative: string;
  subtitle: string;
  tagline: string;
  currency: string;
  version: string;
  packUrl: string;
  printableUrl: string;
  printableDownloadName: string;
  featuredCityIds: string[];
  featuredMapCityIds: string[];
  sidebarCities: { id: string; label: string }[];
  startingCityDefault: string;
  estimatedSizeMb: number;
  statsSummary: string;
}

export interface GuidePack {
  countryId: CountryId;
  version: string;
  hash: string;
  generatedAt: string;
  voivodeships: Voivodeship[];
  cities: City[];
  places: Place[];
  unescoSites: UnescoSite[];
  itineraries: Itinerary[];
  culturalEssays: CulturalEssay[];
  practicalSections: PracticalSection[];
  officialResources: OfficialResource[];
  cityMapGeometries: Record<string, unknown>;
  mapData: CountryMapData;
}

export interface RemoteGuideMeta {
  countryId: CountryId;
  version: string;
  hash: string;
  byteSize: number;
  printableByteSize: number;
  generatedAt: string;
  counts: {
    regions: number;
    cities: number;
    places: number;
    unesco: number;
    itineraries: number;
  };
}

export interface InstalledGuideMeta {
  countryId: CountryId;
  version: string;
  hash: string;
  byteSize: number;
  installedAt: string;
  printableCached: boolean;
}

export type ViewRoute =
  | { view: 'library' }
  | { view: 'home' }
  | { view: 'explore' }
  | { view: 'map'; highlightVoivodeshipId?: string; highlightItineraryId?: string }
  | { view: 'cities'; initialVoivodeshipId?: string }
  | {
      view: 'city';
      cityId: string;
      initialTab?: 'overview' | 'map' | 'places' | 'reader';
      readerPage?: number;
      readerPlaceId?: string;
    }
  | {
      view: 'place';
      placeId: string;
      returnToReader?: {
        cityId: string;
        pageIndex: number;
        placeId: string;
      };
    }
  | { view: 'voivodeships' }
  | { view: 'voivodeship'; voivodeshipId: string }
  | { view: 'unesco'; siteId?: string }
  | { view: 'nature'; voivodeshipId?: string; placeId?: string }
  | { view: 'culture'; essayId?: string }
  | { view: 'itineraries'; itineraryId?: string }
  | { view: 'my-trip' }
  | { view: 'favorites' }
  | { view: 'practical' };
