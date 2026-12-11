import { MAP_VIEWBOX, VOIVODATE_SVG_PATHS } from '../../polandMapPaths';
import { CountryMapData } from '../../../types/guide';

const REGION_LABEL_POSITIONS: Record<string, { x: number; y: number }> = Object.fromEntries(
  Object.entries(VOIVODATE_SVG_PATHS).map(([id, g]) => [id, { x: g.labelX, y: g.labelY }])
);

// Aggiustamenti manuali per evitare sovrapposizioni sui voivodati più compatti
REGION_LABEL_POSITIONS['piccola-polonia'] = { x: 492, y: 635 };
REGION_LABEL_POSITIONS['slesia'] = { x: 388, y: 556 };
REGION_LABEL_POSITIONS['opole'] = { x: 306, y: 545 };
REGION_LABEL_POSITIONS['santacroce'] = { x: 526, y: 528 };
REGION_LABEL_POSITIONS['cuiavia-pomerania'] = { x: 344, y: 230 };
REGION_LABEL_POSITIONS['masovia'] = { x: 548, y: 318 };

export const POLAND_MAP_DATA: CountryMapData = {
  viewBox: MAP_VIEWBOX,
  projection: {
    originLon: 14.124756,
    originLat: 54.835693,
    cosLat: 0.615661,
    scale: 118.5584,
    offsetX: 34.0,
    offsetY: 34.4282,
  },
  defaultCenter: [52.0693, 19.4803],
  defaultZoom: 6,
  mapTitle: 'Mappa della Polonia',
  mapAriaLabel: 'Mappa interattiva dei 16 voivodati della Polonia',
  regionPaths: VOIVODATE_SVG_PATHS,
  regionLabelPositions: REGION_LABEL_POSITIONS,
  seaAreas: [
    {
      id: 'baltic',
      x: 0,
      y: 0,
      width: 440,
      height: 110,
      label: 'MAR BALTICO',
      labelX: 165,
      labelY: 54,
    },
  ],
  neighborLabels: [
    { label: 'GERMANIA', x: 38, y: 365, rotate: -90 },
    { label: 'REPUBBLICA CECA', x: 185, y: 618, rotate: 22 },
    { label: 'SLOVACCHIA', x: 465, y: 730, rotate: -4 },
    { label: 'UCRAINA', x: 752, y: 620, rotate: -65 },
    { label: 'BIELORUSSIA', x: 765, y: 315, rotate: -90 },
    { label: 'LITUANIA', x: 718, y: 66 },
  ],
  capitals: [
    { id: 'varsavia', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'cracovia', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'breslavia', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'danzica', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'poznan', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'torun', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'lublino', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'lodz', placement: { dx: -10, dy: 4, anchor: 'end' } },
    { id: 'katowice', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'stettino', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'bialystok', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'olsztyn', placement: { dx: 10, dy: -6, anchor: 'start' } },
    { id: 'rzeszow', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'kielce', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'opole', placement: { dx: -10, dy: 5, anchor: 'end' } },
    { id: 'zielona-gora', placement: { dx: -10, dy: -6, anchor: 'end' } },
  ],
  towns: [
    { id: 'bydgoszcz', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'gorzow-wielkopolski', shortLabel: 'Gorzów Wlkp.', placement: { dx: -10, dy: -4, anchor: 'end' } },
    { id: 'zamosc', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'zakopane', placement: { dx: 10, dy: 4, anchor: 'start' } },
    { id: 'malbork', placement: { dx: 10, dy: 10, anchor: 'start' } },
    { id: 'sandomierz', placement: { dx: 10, dy: 6, anchor: 'start' } },
    { id: 'czestochowa', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'kazimierz-dolny', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'kolobrzeg', placement: { dx: -8, dy: -8, anchor: 'end' } },
    { id: 'frombork', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'gniezno', placement: { dx: 10, dy: -5, anchor: 'start' } },
    { id: 'plock', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'swidnica', shortLabel: 'Świdnica', placement: { dx: -10, dy: 6, anchor: 'end' } },
    { id: 'jelenia-gora', shortLabel: 'Jelenia Góra', placement: { dx: -10, dy: -6, anchor: 'end' } },
    { id: 'klodzko-stolowe', shortLabel: 'Kłodzko', placement: { dx: 10, dy: 5, anchor: 'start' } },
    { id: 'augustow-suwalszczyzna', shortLabel: 'Augustów', placement: { dx: -10, dy: -5, anchor: 'end' } },
    { id: 'tarnow', shortLabel: 'Tarnów', placement: { dx: 10, dy: -4, anchor: 'start' } },
    { id: 'lancut', placement: { dx: 10, dy: -6, anchor: 'start' } },
  ],
  landmarks: [
    {
      id: 'wieliczka-miniera',
      label: 'Miniera di Wieliczka',
      subtitle: 'UNESCO · Piccola Polonia',
      placement: { dx: 12, dy: 14, anchor: 'start' },
      cityRouteId: 'wieliczka',
    },
    {
      id: 'auschwitz-memoriale',
      label: 'Auschwitz-Birkenau',
      subtitle: 'UNESCO · Oświęcim',
      placement: { dx: -12, dy: 14, anchor: 'end' },
      cityRouteId: 'oswiecim',
    },
    {
      id: 'kalwaria-zebrzydowska',
      label: 'Kalwaria Zebrzydowska',
      subtitle: 'UNESCO · Santuario e Calvario',
      placement: { dx: -12, dy: -12, anchor: 'end' },
    },
    {
      id: 'bialowieza-foresta',
      label: 'Foresta di Białowieża',
      subtitle: 'UNESCO naturale · Podlachia',
      placement: { dx: -10, dy: 14, anchor: 'end' },
      cityRouteId: 'bialowieza',
    },
    {
      id: 'slowinski-parco',
      label: 'Dune di Słowiński',
      subtitle: 'Parco Nazionale · Mar Baltico',
      placement: { dx: -10, dy: -8, anchor: 'end' },
      cityRouteId: 'leba-slowinski',
    },
    {
      id: 'muzakow-parco-unesco',
      label: 'Parco di Mużaków',
      subtitle: 'UNESCO · Łęknica / Lubusz',
      placement: { dx: 10, dy: -10, anchor: 'start' },
      cityRouteId: 'lagow-muzakow',
    },
    {
      id: 'krzemionki-miniere',
      label: 'Miniere di Krzemionki',
      subtitle: 'UNESCO · Santacroce',
      placement: { dx: 12, dy: -8, anchor: 'start' },
      cityRouteId: 'krzemionki',
    },
    {
      id: 'tarnowskie-gory-miniere',
      label: 'Tarnowskie Góry',
      subtitle: 'UNESCO · Slesia',
      placement: { dx: -12, dy: -10, anchor: 'end' },
      cityRouteId: 'pszczyna-tarnowskie',
    },
    {
      id: 'bieszczady-parco',
      label: 'Monti Bieszczady',
      subtitle: 'Parco Nazionale · Precarpazia',
      placement: { dx: -10, dy: 12, anchor: 'end' },
      cityRouteId: 'bieszczady-sanok',
    },
    {
      id: 'wolin-parco-nazionale',
      label: 'Isola di Wolin',
      subtitle: 'Parco Nazionale · Pomerania Occ.',
      placement: { dx: 10, dy: -10, anchor: 'start' },
      cityRouteId: 'wolin-swinoujscie',
    },
  ],
};
