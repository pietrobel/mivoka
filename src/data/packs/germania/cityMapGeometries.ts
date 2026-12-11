import type { CityMapGeometry } from '../../../types/cityMap';

export const GERMAN_CITY_MAP_GEOMETRIES: Record<string, CityMapGeometry> = {
  berlino: {
    historicCoreRadiusKm: 3.4,
    historicCoreCenter: [13.388, 52.517],
    waters: [
      {
        id: 'spree-ber',
        name: 'Fiume Sprea (Spree)',
        kind: 'river',
        widthKm: 0.08,
        points: [
          [13.315, 52.523],
          [13.348, 52.521],
          [13.372, 52.519],
          [13.395, 52.522],
          [13.412, 52.512],
          [13.438, 52.502],
          [13.462, 52.495],
        ],
      },
      {
        id: 'landwehr-ber',
        name: 'Landwehrkanal',
        kind: 'river',
        widthKm: 0.04,
        points: [
          [13.332, 52.509],
          [13.368, 52.504],
          [13.405, 52.497],
          [13.442, 52.496],
        ],
      },
    ],
    greens: [
      {
        id: 'tiergarten-ber',
        name: 'Parco del Tiergarten',
        points: [
          [13.336, 52.519],
          [13.375, 52.519],
          [13.374, 52.509],
          [13.335, 52.510],
        ],
      },
      {
        id: 'schlosspark-charlottenburg',
        name: 'Parco di Charlottenburg',
        points: [
          [13.285, 52.526],
          [13.304, 52.526],
          [13.303, 52.519],
          [13.286, 52.519],
        ],
      },
    ],
    axes: [
      {
        id: 'unter-den-linden',
        name: 'Unter den Linden – Straße des 17. Juni',
        kind: 'royal-route',
        points: [
          [13.340, 52.514],
          [13.3777, 52.5163],
          [13.398, 52.5174],
          [13.413, 52.5219],
        ],
      },
    ],
    streets: [
      {
        id: 'friedrichstrasse',
        name: 'Friedrichstraße',
        kind: 'avenue',
        points: [
          [13.388, 52.529],
          [13.389, 52.517],
          [13.390, 52.504],
        ],
        labelAt: 1,
      },
      {
        id: 'karl-marx-allee',
        name: 'Karl-Marx-Allee',
        kind: 'avenue',
        points: [
          [13.415, 52.521],
          [13.442, 52.517],
          [13.465, 52.515],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'ber-hbf', name: 'Berlin Hauptbahnhof', kind: 'station', lon: 13.3695, lat: 52.5251 },
      { id: 'ber-alex', name: 'Alexanderplatz', kind: 'square', lon: 13.4132, lat: 52.5219 },
      { id: 'ber-oberbaum', name: 'Oberbaumbrücke', kind: 'bridge', lon: 13.4457, lat: 52.5018 },
    ],
    districts: [
      { name: 'MITTE', lon: 13.394, lat: 52.522 },
      { name: 'TIERGARTEN', lon: 13.356, lat: 52.514 },
      { name: 'KREUZBERG', lon: 13.402, lat: 52.498 },
      { name: 'CHARLOTTENBURG', lon: 13.301, lat: 52.516 },
    ],
  },
  monaco: {
    historicCoreRadiusKm: 1.9,
    historicCoreCenter: [11.576, 48.138],
    waters: [
      {
        id: 'isar-muc',
        name: 'Fiume Isar',
        kind: 'river',
        widthKm: 0.12,
        points: [
          [11.560, 48.105],
          [11.576, 48.125],
          [11.588, 48.135],
          [11.596, 48.148],
          [11.615, 48.165],
        ],
      },
    ],
    greens: [
      {
        id: 'englischer-garten',
        name: 'Englischer Garten',
        points: [
          [11.582, 48.143],
          [11.598, 48.144],
          [11.612, 48.172],
          [11.588, 48.170],
        ],
      },
      {
        id: 'hofgarten-muc',
        name: 'Hofgarten',
        points: [
          [11.578, 48.143],
          [11.583, 48.143],
          [11.583, 48.140],
          [11.578, 48.140],
        ],
      },
    ],
    axes: [
      {
        id: 'ludwigstrasse-muc',
        name: 'Ludwigstraße – Kaufingerstraße',
        kind: 'royal-route',
        points: [
          [11.581, 48.152],
          [11.578, 48.143],
          [11.5754, 48.1371],
          [11.566, 48.139],
        ],
      },
    ],
    streets: [
      {
        id: 'maximilianstrasse-muc',
        name: 'Maximilianstraße',
        kind: 'avenue',
        points: [
          [11.578, 48.139],
          [11.587, 48.138],
          [11.594, 48.136],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'muc-hbf', name: 'München Hbf', kind: 'station', lon: 11.5580, lat: 48.1402 },
      { id: 'muc-marien', name: 'Marienplatz', kind: 'square', lon: 11.5754, lat: 48.1371 },
      { id: 'muc-ludwig', name: 'Ludwigsbrücke', kind: 'bridge', lon: 11.5863, lat: 48.1319 },
    ],
    districts: [
      { name: 'ALTSTADT', lon: 11.575, lat: 48.137 },
      { name: 'MAXVORSTADT', lon: 11.571, lat: 48.149 },
      { name: 'HAIDHAUSEN', lon: 11.598, lat: 48.132 },
    ],
  },
  amburgo: {
    historicCoreRadiusKm: 2.3,
    historicCoreCenter: [9.993, 53.548],
    waters: [
      {
        id: 'elba-ham',
        name: 'Fiume Elba (Norderelbe)',
        kind: 'river',
        widthKm: 0.35,
        points: [
          [9.920, 53.543],
          [9.966, 53.544],
          [9.992, 53.540],
          [10.025, 53.535],
        ],
      },
      {
        id: 'alster-ham',
        name: 'Binnenalster & Außenalster',
        kind: 'lake',
        closed: true,
        points: [
          [9.990, 53.553],
          [10.002, 53.554],
          [10.015, 53.568],
          [9.998, 53.575],
          [9.988, 53.563],
        ],
      },
    ],
    greens: [
      {
        id: 'planten-un-blomen',
        name: 'Planten un Blomen',
        points: [
          [9.978, 53.562],
          [9.989, 53.562],
          [9.988, 53.553],
          [9.976, 53.554],
        ],
      },
    ],
    axes: [
      {
        id: 'speicher-axis',
        name: 'Lungoporto Elbpromenade – Speicherstadt',
        kind: 'promenade',
        points: [
          [9.969, 53.545],
          [9.984, 53.541],
          [10.002, 53.545],
        ],
      },
    ],
    streets: [
      {
        id: 'monckebergstrasse',
        name: 'Mönckebergstraße',
        kind: 'avenue',
        points: [
          [9.993, 53.550],
          [10.004, 53.552],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'ham-hbf', name: 'Hamburg Hbf', kind: 'station', lon: 10.0067, lat: 53.5527 },
      { id: 'ham-rathausmarkt', name: 'Rathausmarkt', kind: 'square', lon: 9.9923, lat: 53.5503 },
    ],
    districts: [
      { name: 'HAFENCITY', lon: 9.995, lat: 53.541 },
      { name: 'ALTSTADT', lon: 9.997, lat: 53.550 },
      { name: 'ST. PAULI', lon: 9.963, lat: 53.550 },
    ],
  },
  dresda: {
    historicCoreRadiusKm: 1.7,
    historicCoreCenter: [13.738, 51.053],
    waters: [
      {
        id: 'elba-drs',
        name: 'Fiume Elba (Elbe)',
        kind: 'river',
        widthKm: 0.14,
        points: [
          [13.712, 51.061],
          [13.733, 51.056],
          [13.748, 51.054],
          [13.768, 51.058],
        ],
      },
    ],
    greens: [
      {
        id: 'grosser-garten-drs',
        name: 'Großer Garten',
        points: [
          [13.751, 51.041],
          [13.773, 51.041],
          [13.773, 51.031],
          [13.751, 51.031],
        ],
      },
    ],
    axes: [
      {
        id: 'bruhl-terrace',
        name: 'Terrazza di Brühl – Neumarkt',
        kind: 'promenade',
        points: [
          [13.735, 51.054],
          [13.742, 51.053],
          [13.741, 51.051],
        ],
      },
    ],
    streets: [
      {
        id: 'prager-strasse',
        name: 'Prager Straße',
        kind: 'avenue',
        points: [
          [13.733, 51.041],
          [13.737, 51.048],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'drs-hbf', name: 'Dresden Hbf', kind: 'station', lon: 13.7321, lat: 51.0406 },
      { id: 'drs-augustus', name: 'Augustusbrücke', kind: 'bridge', lon: 13.7393, lat: 51.0554 },
    ],
    districts: [
      { name: 'ALTSTADT', lon: 13.739, lat: 51.051 },
      { name: 'INNERE NEUSTADT', lon: 13.743, lat: 51.060 },
    ],
  },
  colonia: {
    historicCoreRadiusKm: 1.9,
    historicCoreCenter: [6.957, 50.938],
    waters: [
      {
        id: 'reno-cgn',
        name: 'Fiume Reno (Rhein)',
        kind: 'river',
        widthKm: 0.3,
        points: [
          [6.960, 50.920],
          [6.963, 50.935],
          [6.964, 50.945],
          [6.967, 50.958],
        ],
      },
    ],
    greens: [
      {
        id: 'grungurtel-cgn',
        name: 'Innere Grüngürtel',
        points: [
          [6.925, 50.942],
          [6.935, 50.942],
          [6.934, 50.928],
          [6.924, 50.929],
        ],
      },
    ],
    axes: [
      {
        id: 'ring-colonia',
        name: 'Kölner Ringe',
        kind: 'wall-ring',
        points: [
          [6.957, 50.923],
          [6.942, 50.933],
          [6.941, 50.944],
          [6.959, 50.950],
        ],
      },
    ],
    streets: [
      {
        id: 'hohe-strasse',
        name: 'Hohe Straße',
        kind: 'street',
        points: [
          [6.957, 50.940],
          [6.956, 50.934],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'cgn-hbf', name: 'Köln Hbf', kind: 'station', lon: 6.9587, lat: 50.9432 },
      { id: 'cgn-hohenzollern', name: 'Hohenzollernbrücke', kind: 'bridge', lon: 6.9656, lat: 50.9414 },
    ],
    districts: [
      { name: 'ALTSTADT-NORD', lon: 6.956, lat: 50.941 },
      { name: 'DEUTZ', lon: 6.974, lat: 50.939 },
      { name: 'BELGISCHES VIERTEL', lon: 6.936, lat: 50.938 },
    ],
  },
  francoforte: {
    historicCoreRadiusKm: 2.0,
    historicCoreCenter: [8.681, 50.111],
    waters: [
      {
        id: 'meno-fra',
        name: 'Fiume Meno (Main)',
        kind: 'river',
        widthKm: 0.16,
        points: [
          [8.650, 50.101],
          [8.672, 50.106],
          [8.688, 50.108],
          [8.710, 50.106],
        ],
      },
    ],
    greens: [
      {
        id: 'wallanlagen-fra',
        name: 'Anello dei Giardini (Wallanlagen)',
        points: [
          [8.668, 50.116],
          [8.689, 50.117],
          [8.693, 50.109],
          [8.670, 50.109],
        ],
      },
    ],
    axes: [
      {
        id: 'museumsufer-fra',
        name: 'Museumsufer',
        kind: 'promenade',
        points: [
          [8.671, 50.104],
          [8.688, 50.105],
        ],
      },
    ],
    streets: [
      {
        id: 'zeil-fra',
        name: 'Zeil',
        kind: 'avenue',
        points: [
          [8.678, 50.114],
          [8.690, 50.114],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'fra-hbf', name: 'Frankfurt Hbf', kind: 'station', lon: 8.6638, lat: 50.1071 },
      { id: 'fra-eisern', name: 'Eiserner Steg', kind: 'bridge', lon: 8.6821, lat: 50.1079 },
    ],
    districts: [
      { name: 'ALTSTADT', lon: 8.683, lat: 50.110 },
      { name: 'SACHSENHAUSEN', lon: 8.685, lat: 50.100 },
      { name: 'BANKENVERTEL', lon: 8.671, lat: 50.111 },
    ],
  },
  norimberga: {
    historicCoreRadiusKm: 1.5,
    historicCoreCenter: [11.077, 49.454],
    waters: [
      {
        id: 'pegnitz-nue',
        name: 'Fiume Pegnitz',
        kind: 'river',
        widthKm: 0.05,
        points: [
          [11.064, 49.454],
          [11.076, 49.453],
          [11.089, 49.452],
        ],
      },
    ],
    greens: [
      {
        id: 'burggarten-nue',
        name: 'Giardini del Castello',
        points: [
          [11.073, 49.459],
          [11.079, 49.459],
          [11.079, 49.456],
          [11.073, 49.456],
        ],
      },
    ],
    axes: [
      {
        id: 'stadtmauer-nue',
        name: 'Cinta Muraria Imperiale',
        kind: 'wall-ring',
        closed: true,
        points: [
          [11.069, 49.456],
          [11.076, 49.458],
          [11.085, 49.456],
          [11.083, 49.447],
          [11.071, 49.447],
        ],
      },
    ],
    streets: [
      {
        id: 'konigstrasse-nue',
        name: 'Königstraße',
        kind: 'street',
        points: [
          [11.080, 49.447],
          [11.077, 49.453],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'nue-hbf', name: 'Nürnberg Hbf', kind: 'station', lon: 11.0829, lat: 49.4455 },
      { id: 'nue-hauptmarkt', name: 'Hauptmarkt', kind: 'square', lon: 11.0767, lat: 49.4539 },
    ],
    districts: [
      { name: 'SEBALD', lon: 11.076, lat: 49.456 },
      { name: 'ST. LORENZ', lon: 11.078, lat: 49.450 },
    ],
  },
  heidelberg: {
    historicCoreRadiusKm: 1.7,
    historicCoreCenter: [8.707, 49.412],
    waters: [
      {
        id: 'neckar-hei',
        name: 'Fiume Neckar',
        kind: 'river',
        widthKm: 0.12,
        points: [
          [8.675, 49.410],
          [8.700, 49.413],
          [8.720, 49.414],
        ],
      },
    ],
    greens: [
      {
        id: 'schlossgarten-hei',
        name: 'Hortus Palatinus & Boschi',
        points: [
          [8.712, 49.411],
          [8.723, 49.411],
          [8.722, 49.406],
          [8.712, 49.406],
        ],
      },
    ],
    axes: [
      {
        id: 'philosophenweg-hei',
        name: 'Sentiero dei Filosofi (Philosophenweg)',
        kind: 'promenade',
        points: [
          [8.695, 49.416],
          [8.712, 49.416],
        ],
      },
    ],
    streets: [
      {
        id: 'hauptstrasse-hei',
        name: 'Hauptstraße',
        kind: 'street',
        points: [
          [8.693, 49.409],
          [8.712, 49.412],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'hei-hbf', name: 'Heidelberg Hbf', kind: 'station', lon: 8.6754, lat: 49.4036 },
      { id: 'hei-alte-brucke', name: 'Alte Brücke', kind: 'bridge', lon: 8.7095, lat: 49.4143 },
    ],
    districts: [
      { name: 'ALTSTADT', lon: 8.707, lat: 49.411 },
      { name: 'NEUENHEIM', lon: 8.698, lat: 49.418 },
    ],
  },
  potsdam: {
    historicCoreRadiusKm: 2.5,
    historicCoreCenter: [13.048, 52.400],
    waters: [
      {
        id: 'havel-pot',
        name: 'Fiume Havel & Jungfernsee',
        kind: 'river',
        widthKm: 0.25,
        points: [
          [13.035, 52.375],
          [13.065, 52.393],
          [13.082, 52.415],
        ],
      },
    ],
    greens: [
      {
        id: 'sanssouci-park',
        name: 'Parco di Sanssouci',
        points: [
          [13.016, 52.406],
          [13.046, 52.406],
          [13.046, 52.396],
          [13.016, 52.396],
        ],
      },
    ],
    axes: [
      {
        id: 'hauptallee-sanssouci',
        name: 'Viale Principale di Sanssouci',
        kind: 'royal-route',
        points: [
          [13.018, 52.401],
          [13.044, 52.401],
        ],
      },
    ],
    streets: [
      {
        id: 'brandenburger-pot',
        name: 'Brandenburger Straße',
        kind: 'street',
        points: [
          [13.048, 52.399],
          [13.059, 52.400],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'pot-hbf', name: 'Potsdam Hbf', kind: 'station', lon: 13.0672, lat: 52.3916 },
      { id: 'pot-glienicke', name: 'Glienicker Brücke', kind: 'bridge', lon: 13.0901, lat: 52.4134 },
    ],
    districts: [
      { name: 'SANSSOUCI', lon: 13.038, lat: 52.403 },
      { name: 'HOLLÄNDISCHES VIERTEL', lon: 13.060, lat: 52.402 },
    ],
  },
  lubecca: {
    historicCoreRadiusKm: 1.2,
    historicCoreCenter: [10.686, 53.866],
    waters: [
      {
        id: 'trave-lub',
        name: 'Fiume Trave e Canale',
        kind: 'river',
        widthKm: 0.08,
        points: [
          [10.676, 53.860],
          [10.681, 53.873],
          [10.692, 53.872],
          [10.693, 53.860],
        ],
      },
    ],
    greens: [
      {
        id: 'wallanlagen-lub',
        name: 'Bastioni Verdi della Trave',
        points: [
          [10.678, 53.861],
          [10.686, 53.860],
          [10.686, 53.858],
          [10.678, 53.858],
        ],
      },
    ],
    axes: [
      {
        id: 'breite-strasse-lub',
        name: 'Breite Straße',
        kind: 'royal-route',
        points: [
          [10.686, 53.864],
          [10.687, 53.870],
        ],
      },
    ],
    streets: [
      {
        id: 'holstenstrasse-lub',
        name: 'Holstenstraße',
        kind: 'street',
        points: [
          [10.680, 53.866],
          [10.685, 53.866],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'lub-hbf', name: 'Lübeck Hbf', kind: 'station', lon: 10.6701, lat: 53.8673 },
      { id: 'lub-markt', name: 'Marktplatz', kind: 'square', lon: 10.6858, lat: 53.8665 },
    ],
    districts: [
      { name: 'ALTSTADTINSEL', lon: 10.686, lat: 53.867 },
    ],
  },
  weimar: {
    historicCoreRadiusKm: 1.2,
    historicCoreCenter: [11.328, 50.978],
    waters: [
      {
        id: 'ilm-wei',
        name: 'Fiume Ilm',
        kind: 'river',
        widthKm: 0.03,
        points: [
          [11.337, 50.968],
          [11.335, 50.979],
          [11.334, 50.986],
        ],
      },
    ],
    greens: [
      {
        id: 'park-ilm-wei',
        name: 'Parco sull’Ilm',
        points: [
          [11.332, 50.980],
          [11.341, 50.980],
          [11.341, 50.969],
          [11.332, 50.969],
        ],
      },
    ],
    axes: [
      {
        id: 'schillerstrasse-wei',
        name: 'Schillerstraße – Frauenplan',
        kind: 'promenade',
        points: [
          [11.325, 50.979],
          [11.328, 50.977],
        ],
      },
    ],
    streets: [],
    landmarks: [
      { id: 'wei-hbf', name: 'Weimar Hbf', kind: 'station', lon: 11.3275, lat: 50.9906 },
      { id: 'wei-markt', name: 'Marktplatz', kind: 'square', lon: 11.3292, lat: 50.9791 },
    ],
    districts: [{ name: 'CENTRO CLASSICO', lon: 11.328, lat: 50.979 }],
  },
  treviri: {
    historicCoreRadiusKm: 1.4,
    historicCoreCenter: [6.641, 49.756],
    waters: [
      {
        id: 'mosella-tre',
        name: 'Fiume Mosella (Mosel)',
        kind: 'river',
        widthKm: 0.14,
        points: [
          [6.625, 49.744],
          [6.628, 49.756],
          [6.633, 49.768],
        ],
      },
    ],
    greens: [
      {
        id: 'palastgarten-tre',
        name: 'Palastgarten',
        points: [
          [6.641, 49.753],
          [6.647, 49.753],
          [6.647, 49.749],
          [6.641, 49.749],
        ],
      },
    ],
    axes: [
      {
        id: 'simeonstrasse-tre',
        name: 'Simeonstraße – Hauptmarkt',
        kind: 'royal-route',
        points: [
          [6.6440, 49.7596],
          [6.6412, 49.7566],
        ],
      },
    ],
    streets: [],
    landmarks: [
      { id: 'tre-hbf', name: 'Trier Hbf', kind: 'station', lon: 6.6526, lat: 49.7569 },
      { id: 'tre-romerbrucke', name: 'Römerbrücke', kind: 'bridge', lon: 6.6267, lat: 49.7519 },
    ],
    districts: [{ name: 'ALTSTADT', lon: 6.642, lat: 49.756 }],
  },
  bamberga: {
    historicCoreRadiusKm: 1.3,
    historicCoreCenter: [10.888, 49.892],
    waters: [
      {
        id: 'regnitz-bam',
        name: 'Fiume Regnitz (due bracci)',
        kind: 'river',
        widthKm: 0.06,
        points: [
          [10.882, 49.886],
          [10.887, 49.892],
          [10.892, 49.899],
        ],
      },
    ],
    greens: [
      {
        id: 'roseto-bam',
        name: 'Rosengarten',
        points: [
          [10.880, 49.892],
          [10.883, 49.892],
          [10.883, 49.890],
          [10.880, 49.890],
        ],
      },
    ],
    axes: [],
    streets: [],
    landmarks: [
      { id: 'bam-domplatz', name: 'Domplatz', kind: 'square', lon: 10.8826, lat: 49.8909 },
      { id: 'bam-hbf', name: 'Bamberg Bahnhof', kind: 'station', lon: 10.8995, lat: 49.9006 },
    ],
    districts: [{ name: 'INSELSTADT', lon: 10.889, lat: 49.892 }],
  },
  ratisbona: {
    historicCoreRadiusKm: 1.3,
    historicCoreCenter: [12.098, 49.019],
    waters: [
      {
        id: 'danubio-rat',
        name: 'Fiume Danubio (Donau)',
        kind: 'river',
        widthKm: 0.14,
        points: [
          [12.075, 49.024],
          [12.098, 49.022],
          [12.118, 49.020],
        ],
      },
    ],
    greens: [],
    axes: [
      {
        id: 'danubio-promenade',
        name: 'Passeggiata del Danubio',
        kind: 'promenade',
        points: [
          [12.089, 49.021],
          [12.104, 49.020],
        ],
      },
    ],
    streets: [],
    landmarks: [
      { id: 'rat-hbf', name: 'Regensburg Hbf', kind: 'station', lon: 12.0996, lat: 49.0117 },
      { id: 'rat-ponte', name: 'Steinerne Brücke', kind: 'bridge', lon: 12.0972, lat: 49.0216 },
    ],
    districts: [{ name: 'ALTSTADT', lon: 12.097, lat: 49.019 }],
  },
  aquisgrana: {
    historicCoreRadiusKm: 1.1,
    historicCoreCenter: [6.084, 50.775],
    waters: [],
    greens: [{ id: 'elisengarten-aac', name: 'Elisengarten', points: [[6.085, 50.775], [6.088, 50.775], [6.088, 50.773], [6.085, 50.773]] }],
    axes: [],
    streets: [],
    landmarks: [
      { id: 'aac-hbf', name: 'Aachen Hbf', kind: 'station', lon: 6.0913, lat: 50.7678 },
      { id: 'aac-katschhof', name: 'Katschhof', kind: 'square', lon: 6.0837, lat: 50.7753 },
    ],
    districts: [{ name: 'ALTSTADT', lon: 6.084, lat: 50.775 }],
  },
  stoccarda: {
    historicCoreRadiusKm: 2.0,
    historicCoreCenter: [9.180, 48.778],
    waters: [
      {
        id: 'neckar-str',
        name: 'Fiume Neckar',
        kind: 'river',
        widthKm: 0.1,
        points: [
          [9.210, 48.785],
          [9.222, 48.798],
          [9.230, 48.812],
        ],
      },
    ],
    greens: [
      {
        id: 'schlossgarten-str',
        name: 'Schlossgarten',
        points: [
          [9.180, 48.782],
          [9.196, 48.794],
          [9.202, 48.791],
          [9.185, 48.779],
        ],
      },
    ],
    axes: [
      {
        id: 'konigstrasse-str',
        name: 'Königstraße',
        kind: 'royal-route',
        points: [
          [9.174, 48.775],
          [9.181, 48.782],
        ],
      },
    ],
    streets: [],
    landmarks: [
      { id: 'str-hbf', name: 'Stuttgart Hbf', kind: 'station', lon: 9.1816, lat: 48.7840 },
      { id: 'str-schloss', name: 'Schlossplatz', kind: 'square', lon: 9.1797, lat: 48.7785 },
    ],
    districts: [{ name: 'MITTE', lon: 9.180, lat: 48.778 }],
  },
  quedlinburg: {
    historicCoreRadiusKm: 1.5,
    historicCoreCenter: [11.1422, 51.7895],
    waters: [
      {
        id: 'bode-qdb',
        name: 'Fiume Bode (Mühlgraben)',
        kind: 'river',
        widthKm: 0.03,
        points: [
          [11.132, 51.781],
          [11.143, 51.787],
          [11.149, 51.792],
          [11.156, 51.798],
        ],
      },
    ],
    greens: [
      {
        id: 'bruhl-qdb',
        name: 'Parco del Brühl',
        points: [
          [11.126, 51.783],
          [11.136, 51.785],
          [11.136, 51.778],
          [11.127, 51.778],
        ],
      },
    ],
    axes: [
      {
        id: 'altstadt-achse-qdb',
        name: 'Steinbrücke – Markt – Schloßberg',
        kind: 'promenade',
        points: [
          [11.145, 51.792],
          [11.1419, 51.7896],
          [11.1362, 51.7857],
        ],
      },
    ],
    streets: [
      {
        id: 'breite-strasse-qdb',
        name: 'Breite Straße',
        kind: 'avenue',
        points: [
          [11.142, 51.790],
          [11.144, 51.794],
        ],
      },
    ],
    landmarks: [
      { id: 'qdb-bf', name: 'Quedlinburg Bahnhof', kind: 'station', lon: 11.1495, lat: 51.7858 },
      { id: 'qdb-markt', name: 'Marktplatz', kind: 'square', lon: 11.1420, lat: 51.7897 },
      { id: 'qdb-schloss', name: 'Schloßberg', kind: 'square', lon: 11.1361, lat: 51.7857 },
    ],
    districts: [
      { name: 'ALTSTADT', lon: 11.142, lat: 51.790 },
      { name: 'SCHLOSSBERG', lon: 11.136, lat: 51.785 },
      { name: 'MÜNZENBERG', lon: 11.132, lat: 51.787 },
    ],
  },
  naumburg: {
    historicCoreRadiusKm: 1.4,
    historicCoreCenter: [11.8085, 51.1528],
    waters: [
      {
        id: 'saale-nau',
        name: 'Fiume Saale',
        kind: 'river',
        widthKm: 0.05,
        points: [
          [11.778, 51.144],
          [11.792, 51.158],
          [11.815, 51.167],
          [11.838, 51.170],
        ],
      },
    ],
    greens: [
      {
        id: 'wallgraben-nau',
        name: 'Viali delle Mura (Bürgergarten)',
        points: [
          [11.812, 51.156],
          [11.817, 51.154],
          [11.816, 51.149],
          [11.811, 51.150],
        ],
      },
    ],
    axes: [
      {
        id: 'dom-markt-nau',
        name: 'Domplatz – Steinweg – Markt',
        kind: 'promenade',
        points: [
          [11.8037, 51.1546],
          [11.8068, 51.1536],
          [11.8098, 51.1522],
        ],
      },
    ],
    streets: [
      {
        id: 'herrenstrasse-nau',
        name: 'Herrenstraße',
        kind: 'avenue',
        points: [
          [11.8098, 51.1522],
          [11.8134, 51.1518],
        ],
      },
    ],
    landmarks: [
      { id: 'nau-hbf', name: 'Naumburg (Saale) Hbf', kind: 'station', lon: 11.7955, lat: 51.1628 },
      { id: 'nau-dom', name: 'Domplatz', kind: 'square', lon: 11.8037, lat: 51.1546 },
      { id: 'nau-markt', name: 'Marktplatz', kind: 'square', lon: 11.8098, lat: 51.1522 },
    ],
    districts: [
      { name: 'DOMVIERTEL', lon: 11.804, lat: 51.155 },
      { name: 'BÜRGERSTADT', lon: 11.810, lat: 51.152 },
    ],
  },
};
