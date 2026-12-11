import { Place } from '../types/guide';
import { PLACES_V01A } from './catalog/v01a_breslavia_swidnica_jawor';
import { PLACES_V01B1 } from './catalog/v01b1_walbrzych_jelenia';
import { PLACES_V01B2 } from './catalog/v01b2_karpacz_szklarska';
import { PLACES_V01C } from './catalog/v01c_klodzko_terme';
import { PLACES_V01D1 } from './catalog/v01d1_boleslawiec_legnica_lubiaz_trzebnica';
import { PLACES_V01D2 } from './catalog/v01d2_barycz_krzeszow_henrykow';
import { PLACES_V01E1 } from './catalog/v01e1_altri_centri_bassa_slesia';
import { PLACES_V01E2 } from './catalog/v01e2_altri_centri_bassa_slesia';
import { PLACES_V02A } from './catalog/v02a_malopolskie';
import { PLACES_V02B } from './catalog/v02b_malopolskie';
import { PLACES_V03 } from './catalog/v03_swietokrzyskie';
import { PLACES_V04 } from './catalog/v04_podkarpackie';
import { PLACES_V05 } from './catalog/v05_podlaskie';
import { PLACES_V06A } from './catalog/v06a_lubelskie';
import { PLACES_V06B } from './catalog/v06b_lubelskie';
import { PLACES_V07A } from './catalog/v07a_lubuskie';
import { PLACES_V07B } from './catalog/v07b_lubuskie';
import { PLACES_V08A } from './catalog/v08a_wielkopolskie';
import { PLACES_V08B } from './catalog/v08b_wielkopolskie';
import { PLACES_V09A } from './catalog/v09a_lodzkie';
import { PLACES_V09B } from './catalog/v09b_lodzkie';
import { PLACES_V10A } from './catalog/v10a_mazowieckie';
import { PLACES_V10B } from './catalog/v10b_mazowieckie';
import { PLACES_V11A } from './catalog/v11a_kujawsko_pomorskie';
import { PLACES_V11B } from './catalog/v11b_kujawsko_pomorskie';
import { PLACES_V12A } from './catalog/v12a_pomorskie';
import { PLACES_V12B } from './catalog/v12b_pomorskie';
import { PLACES_V13 } from './catalog/v13_warminsko_mazurskie';
import { PLACES_V14A } from './catalog/v14a_zachodniopomorskie';
import { PLACES_V14B } from './catalog/v14b_zachodniopomorskie';
import { PLACES_V15A } from './catalog/v15a_opolskie';
import { PLACES_V15B } from './catalog/v15b_opolskie';
import { PLACES_V16A } from './catalog/v16a_slaskie';
import { PLACES_V16B } from './catalog/v16b_slaskie';
import { PLACES_V17A } from './catalog/v17a_cracovia_varsavia_espansione';
import { PLACES_V17B } from './catalog/v17b_danzica_breslavia_altre_espansione';
import { PLACES_V18_FRANCESCANI_MONUMENTI } from './catalog/v18_chiese_francescani_monumenti';
import { PLACES_V19_BORGHI_APPROFONDIMENTI } from './catalog/v19_borghi_storici_approfondimenti';
import { CITIES } from './cities';
import { VOIVODESHIPS } from './voivodships';
import { applyPlaceEnrichments } from './placeEnrichments';

const RAW_PLACES: Place[] = [
  ...PLACES_V01A,
  ...PLACES_V01B1,
  ...PLACES_V01B2,
  ...PLACES_V01C,
  ...PLACES_V01D1,
  ...PLACES_V01D2,
  ...PLACES_V01E1,
  ...PLACES_V01E2,
  ...PLACES_V02A,
  ...PLACES_V02B,
  ...PLACES_V03,
  ...PLACES_V04,
  ...PLACES_V05,
  ...PLACES_V06A,
  ...PLACES_V06B,
  ...PLACES_V07A,
  ...PLACES_V07B,
  ...PLACES_V08A,
  ...PLACES_V08B,
  ...PLACES_V09A,
  ...PLACES_V09B,
  ...PLACES_V10A,
  ...PLACES_V10B,
  ...PLACES_V11A,
  ...PLACES_V11B,
  ...PLACES_V12A,
  ...PLACES_V12B,
  ...PLACES_V13,
  ...PLACES_V14A,
  ...PLACES_V14B,
  ...PLACES_V15A,
  ...PLACES_V15B,
  ...PLACES_V16A,
  ...PLACES_V16B,
  ...PLACES_V17A,
  ...PLACES_V17B,
  ...PLACES_V18_FRANCESCANI_MONUMENTI,
  ...PLACES_V19_BORGHI_APPROFONDIMENTI,
];

export const PLACES: Place[] = applyPlaceEnrichments(RAW_PLACES, CITIES, VOIVODESHIPS);

export const PLACE_BY_ID: Record<string, Place> = Object.fromEntries(
  PLACES.map((p) => [p.id, p])
);

export function getPlacesByVoivodeship(voivodeshipId: string): Place[] {
  return PLACES.filter((p) => p.voivodeshipId === voivodeshipId);
}

export function getPlacesByCity(cityId: string): Place[] {
  return PLACES.filter((p) => p.cityId === cityId);
}
