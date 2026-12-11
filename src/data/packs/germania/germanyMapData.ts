import { CountryMapData } from '../../../types/guide';
import {
  GERMANY_MAP_VIEWBOX,
  GERMANY_PROJECTION,
  GERMANY_REGION_PATHS,
} from './germanyMapPaths';

function projPoint(lon: number, lat: number): { x: number; y: number } {
  const x =
    GERMANY_PROJECTION.offsetX +
    (lon - GERMANY_PROJECTION.originLon) *
      GERMANY_PROJECTION.cosLat *
      GERMANY_PROJECTION.scale;
  const y =
    GERMANY_PROJECTION.offsetY +
    (GERMANY_PROJECTION.originLat - lat) * GERMANY_PROJECTION.scale;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

// Posizionamento calibrato delle etichette sui 16 Bundesländer (evitando sovrapposizioni su Berlino, Amburgo e Brema)
const REGION_LABEL_POSITIONS: Record<string, { x: number; y: number }> = {
  'schleswig-holstein': projPoint(9.85, 54.18),
  amburgo: projPoint(10.02, 53.68),
  'meclemburgo-pomerania-anteriore': projPoint(12.65, 53.72),
  'bassa-sassonia': projPoint(9.35, 52.72),
  brema: projPoint(8.78, 53.20),
  brandeburgo: projPoint(13.85, 52.05),
  berlino: projPoint(13.40, 52.52),
  'sassonia-anhalt': projPoint(11.68, 51.95),
  sassonia: projPoint(13.38, 51.02),
  turingia: projPoint(11.02, 50.88),
  'renania-settentrionale-vestfalia': projPoint(7.42, 51.45),
  assia: projPoint(9.02, 50.65),
  'renania-palatinato': projPoint(7.25, 50.08),
  saarland: projPoint(6.88, 49.36),
  'baden-wurttemberg': projPoint(8.95, 48.55),
  baviera: projPoint(11.52, 48.95),
};

export const GERMANY_MAP_DATA: CountryMapData = {
  viewBox: GERMANY_MAP_VIEWBOX,
  projection: GERMANY_PROJECTION,
  defaultCenter: [51.1657, 10.4515],
  defaultZoom: 6,
  mapTitle: 'Mappa della Germania',
  mapAriaLabel: 'Mappa interattiva dei 16 Länder della Germania',
  regionPaths: GERMANY_REGION_PATHS,
  regionLabelPositions: REGION_LABEL_POSITIONS,
  seaAreas: [
    {
      id: 'north-sea',
      x: 0,
      y: 0,
      width: 280,
      height: 155,
      label: 'MARE DEL NORD',
      labelX: 118,
      labelY: 96,
    },
    {
      id: 'baltic-sea',
      x: 420,
      y: 0,
      width: 380,
      height: 140,
      label: 'MAR BALTICO',
      labelX: 470,
      labelY: 74,
    },
  ],
  neighborLabels: [
    { label: 'DANIMARCA', x: 345, y: 42 },
    { label: 'PAESI BASSI', x: 112, y: 295, rotate: -90 },
    { label: 'BELGIO', x: 108, y: 420, rotate: -70 },
    { label: 'LUSSEMBURGO', x: 118, y: 492 },
    { label: 'FRANCIA', x: 162, y: 615, rotate: -55 },
    { label: 'SVIZZERA', x: 295, y: 722 },
    { label: 'AUSTRIA', x: 525, y: 716, rotate: -8 },
    { label: 'REPUBBLICA CECA', x: 642, y: 505, rotate: 52 },
    { label: 'POLONIA', x: 678, y: 265, rotate: -90 },
  ],
  capitals: [
    { id: 'berlino', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'potsdam', placement: { dx: -10, dy: 8, anchor: 'end' } },
    { id: 'monaco', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'amburgo', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'dresda', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'stoccarda', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'colonia', shortLabel: 'Colonia / Düsseldorf', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'francoforte', shortLabel: 'Francoforte / Wiesbaden', placement: { dx: 10, dy: -4, anchor: 'start' } },
    { id: 'hannover', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'brema', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'kiel-mare-wadden', shortLabel: 'Kiel', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'schwerin-rostock', shortLabel: 'Schwerin', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'erfurt-eisenach', shortLabel: 'Erfurt', placement: { dx: -10, dy: 4, anchor: 'end' } },
    { id: 'magonza-spira', shortLabel: 'Magonza', placement: { dx: -10, dy: 6, anchor: 'end' } },
    { id: 'saarbrucken', shortLabel: 'Saarbrücken', placement: { dx: -10, dy: 5, anchor: 'end' } },
    { id: 'dessau-wittenberg', shortLabel: 'Magdeburgo / Dessau', placement: { dx: 10, dy: -6, anchor: 'start' } },
  ],
  towns: [
    { id: 'norimberga', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'heidelberg', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'lubecca', placement: { dx: 10, dy: 6, anchor: 'start' } },
    { id: 'weimar', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'treviri', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'lipsia', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'aquisgrana', placement: { dx: -10, dy: 8, anchor: 'end' } },
    { id: 'bamberga', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'ratisbona', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'wurzburg', placement: { dx: -10, dy: -4, anchor: 'end' } },
    { id: 'foresta-nera', shortLabel: 'Friburgo', placement: { dx: -10, dy: 4, anchor: 'end' } },
    { id: 'goslar-harz', shortLabel: 'Goslar', placement: { dx: 10, dy: 5, anchor: 'start' } },
    { id: 'quedlinburg', shortLabel: 'Quedlinburg', placement: { dx: -10, dy: -4, anchor: 'end' } },
    { id: 'naumburg', shortLabel: 'Naumburg', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'munster', shortLabel: 'Münster', placement: { dx: -10, dy: -5, anchor: 'end' } },
  ],
  landmarks: [
    {
      id: 'alpi-neuschwanstein',
      label: 'Castello di Neuschwanstein',
      subtitle: 'Baviera · Alpi Bavaresi',
      placement: { dx: -10, dy: 12, anchor: 'end' },
      cityRouteId: 'alpi-bavaresi',
    },
    {
      id: 'rugen-jasmund-scogliere',
      label: 'Scogliere di Rügen',
      subtitle: 'UNESCO · Mar Baltico',
      placement: { dx: 10, dy: -8, anchor: 'start' },
      cityRouteId: 'rugen',
    },
    {
      id: 'valle-reno-loreley',
      label: 'Medio Reno e Loreley',
      subtitle: 'UNESCO · Valle del Reno',
      placement: { dx: -10, dy: -10, anchor: 'end' },
      cityRouteId: 'valle-del-reno',
    },
    {
      id: 'zollverein-essen',
      label: 'Zollverein (Essen)',
      subtitle: 'UNESCO · Bacino della Ruhr',
      placement: { dx: -10, dy: -10, anchor: 'end' },
      cityRouteId: 'dusseldorf-ruhr',
    },
    {
      id: 'kassel-bergpark',
      label: 'Bergpark Wilhelmshöhe',
      subtitle: 'UNESCO · Kassel',
      placement: { dx: -10, dy: -8, anchor: 'end' },
      cityRouteId: 'kassel-assia',
    },
    {
      id: 'dresda-bastei',
      label: 'Svizzera Sassone (Bastei)',
      subtitle: 'Parco Nazionale · Elba',
      placement: { dx: 10, dy: 12, anchor: 'start' },
      cityRouteId: 'dresda',
    },
    {
      id: 'wadden-parco-schleswig',
      label: 'Mare dei Wadden',
      subtitle: 'UNESCO naturale · Mare del Nord',
      placement: { dx: -10, dy: -6, anchor: 'end' },
      cityRouteId: 'kiel-mare-wadden',
    },
  ],
};
