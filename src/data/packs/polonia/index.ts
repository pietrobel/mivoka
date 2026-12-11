import { COUNTRY_BY_ID } from '../../countries';
import { VOIVODESHIPS } from '../../voivodships';
import { CITIES } from '../../cities';
import { PLACES } from '../../places';
import { UNESCO_SITES } from '../../unesco';
import { ITINERARIES } from '../../itineraries';
import { CULTURAL_ESSAYS } from '../../culture';
import { OFFICIAL_RESOURCES, PRACTICAL_SECTIONS } from '../../practicalInfo';
import { CITY_MAP_GEOMETRIES } from '../../cityMapGeometries';
import { POLAND_MAP_DATA } from './mapData';
import { GuidePack } from '../../../types/guide';

export const POLAND_GUIDE_PACK: GuidePack = {
  countryId: 'polonia',
  version: COUNTRY_BY_ID.polonia.version,
  hash: '',
  generatedAt: new Date().toISOString(),
  voivodeships: VOIVODESHIPS,
  cities: CITIES,
  places: PLACES,
  unescoSites: UNESCO_SITES,
  itineraries: ITINERARIES,
  culturalEssays: CULTURAL_ESSAYS,
  practicalSections: PRACTICAL_SECTIONS,
  officialResources: OFFICIAL_RESOURCES,
  cityMapGeometries: CITY_MAP_GEOMETRIES,
  mapData: POLAND_MAP_DATA,
};
