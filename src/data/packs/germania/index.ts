import { GuidePack } from '../../../types/guide';
import { GERMAN_LAENDER } from './laender';
import { GERMAN_CITIES } from './cities';
import { GERMAN_PLACES_PART1 } from './places_part1';
import { GERMAN_PLACES_PART2 } from './places_part2';
import { GERMAN_PLACES_PART3 } from './places_part3';
import { GERMAN_PLACES_PART4_NORTH_WEST } from './places_part4_north_west';
import { GERMAN_PLACES_PART5_BAVARIA_SW } from './places_part5_bavaria_sw';
import { GERMAN_PLACES_PART6_CENTRAL_EAST } from './places_part6_central_east';
import { GERMAN_PLACES_PART7_RHINE_WEST } from './places_part7_rhine_west';
import { applyGermanPlaceEnrichments } from './placeEnrichmentsDe';
import {
  GERMAN_CULTURAL_ESSAYS,
  GERMAN_ITINERARIES,
  GERMAN_OFFICIAL_RESOURCES,
  GERMAN_PRACTICAL_SECTIONS,
  GERMAN_UNESCO_SITES,
} from './unesco_itineraries_info';
import { GERMAN_CITY_MAP_GEOMETRIES } from './cityMapGeometries';
import { GERMANY_MAP_DATA } from './germanyMapData';

const RAW_GERMANY_PLACES = [
  ...GERMAN_PLACES_PART1,
  ...GERMAN_PLACES_PART2,
  ...GERMAN_PLACES_PART3,
  ...GERMAN_PLACES_PART4_NORTH_WEST,
  ...GERMAN_PLACES_PART5_BAVARIA_SW,
  ...GERMAN_PLACES_PART6_CENTRAL_EAST,
  ...GERMAN_PLACES_PART7_RHINE_WEST,
];

export const GERMANY_PLACES = applyGermanPlaceEnrichments(
  RAW_GERMANY_PLACES,
  GERMAN_CITIES,
  GERMAN_LAENDER
);

export const GERMANY_GUIDE_PACK: GuidePack = {
  countryId: 'germania',
  version: '2026.12.3',
  hash: '',
  generatedAt: '2026-12-11T00:00:00.000Z',
  voivodeships: GERMAN_LAENDER,
  cities: GERMAN_CITIES,
  places: GERMANY_PLACES,
  unescoSites: GERMAN_UNESCO_SITES,
  itineraries: GERMAN_ITINERARIES,
  culturalEssays: GERMAN_CULTURAL_ESSAYS,
  practicalSections: GERMAN_PRACTICAL_SECTIONS,
  officialResources: GERMAN_OFFICIAL_RESOURCES,
  cityMapGeometries: GERMAN_CITY_MAP_GEOMETRIES,
  mapData: GERMANY_MAP_DATA,
};
