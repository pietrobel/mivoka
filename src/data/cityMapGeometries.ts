export interface CityWaterFeature {
  id: string;
  name: string;
  kind: 'river' | 'lake' | 'sea';
  /** [lon, lat][] */
  points: [number, number][];
  closed?: boolean;
  widthKm?: number;
}

export interface CityGreenZone {
  id: string;
  name: string;
  /** [lon, lat][] closed polygon */
  points: [number, number][];
}

export interface CityAxisFeature {
  id: string;
  name: string;
  kind: 'royal-route' | 'wall-ring' | 'promenade';
  /** [lon, lat][] */
  points: [number, number][];
  closed?: boolean;
}

export interface CityStreetFeature {
  id: string;
  name: string;
  kind: 'avenue' | 'street';
  points: [number, number][];
  labelAt?: number; // index along points to place street label
}

export interface CityReferenceLandmark {
  id: string;
  name: string;
  kind: 'station' | 'bridge' | 'square';
  lon: number;
  lat: number;
}

export interface CityDistrictLabel {
  name: string;
  lon: number;
  lat: number;
}

export interface CityMapGeometry {
  /** Radius in km around center used for the "Centro storico" preset zoom */
  historicCoreRadiusKm: number;
  /** Custom center [lon, lat] for the "Centro storico" preset zoom if different from city centroid */
  historicCoreCenter?: [number, number];
  waters: CityWaterFeature[];
  greens: CityGreenZone[];
  axes: CityAxisFeature[];
  streets: CityStreetFeature[];
  landmarks: CityReferenceLandmark[];
  districts: CityDistrictLabel[];
}

export const CITY_MAP_GEOMETRIES: Record<string, CityMapGeometry> = {
  cracovia: {
    historicCoreRadiusKm: 1.9,
    historicCoreCenter: [19.941, 50.0565],
    waters: [
      {
        id: 'wisla-krk',
        name: 'Fiume Vistola (Wisła)',
        kind: 'river',
        widthKm: 0.14,
        points: [
          [19.795, 50.014],
          [19.835, 50.032],
          [19.878, 50.044],
          [19.908, 50.049],
          [19.927, 50.052],
          [19.933, 50.0545],
          [19.934, 50.051],
          [19.941, 50.0472],
          [19.952, 50.0468],
          [19.963, 50.0505],
          [19.976, 50.055],
          [20.005, 50.057],
          [20.048, 50.053],
        ],
      },
      {
        id: 'rudawa-krk',
        name: 'Fiume Rudawa',
        kind: 'river',
        widthKm: 0.04,
        points: [
          [19.882, 50.066],
          [19.901, 50.059],
          [19.918, 50.051],
        ],
      },
    ],
    greens: [
      {
        id: 'planty-krk',
        name: 'Parco Planty',
        points: [
          [19.9325, 50.0638],
          [19.9388, 50.0658],
          [19.9442, 50.0632],
          [19.9448, 50.0592],
          [19.9412, 50.0562],
          [19.9362, 50.0558],
          [19.9324, 50.0592],
        ],
      },
      {
        id: 'blonia-krk',
        name: 'Prati di Błonia',
        points: [
          [19.902, 50.0608],
          [19.918, 50.061],
          [19.920, 50.058],
          [19.903, 50.0575],
        ],
      },
      {
        id: 'lasek-wolski',
        name: 'Foresta Wolski',
        points: [
          [19.845, 50.062],
          [19.878, 50.061],
          [19.882, 50.049],
          [19.844, 50.048],
        ],
      },
    ],
    axes: [
      {
        id: 'via-regia-krk',
        name: 'Strada Reale (Droga Królewska)',
        kind: 'royal-route',
        points: [
          [19.9416, 50.0654],
          [19.9395, 50.0631],
          [19.9375, 50.0617],
          [19.9379, 50.0585],
          [19.9383, 50.0566],
          [19.9354, 50.054],
        ],
      },
    ],
    streets: [
      {
        id: 'krk-aleje',
        name: 'Al. Trzech Wieszczów',
        kind: 'avenue',
        points: [
          [19.9265, 50.072],
          [19.9255, 50.0625],
          [19.9268, 50.053],
          [19.9325, 50.046],
        ],
        labelAt: 1,
      },
      {
        id: 'krk-dietla',
        name: 'ul. Dietla',
        kind: 'avenue',
        points: [
          [19.935, 50.0532],
          [19.944, 50.055],
          [19.953, 50.0568],
        ],
        labelAt: 1,
      },
      {
        id: 'krk-starowislna',
        name: 'ul. Starowiślna',
        kind: 'street',
        points: [
          [19.9438, 50.0598],
          [19.9465, 50.0542],
          [19.9495, 50.0482],
          [19.954, 50.0445],
        ],
        labelAt: 1,
      },
      {
        id: 'krk-krakowska',
        name: 'ul. Krakowska',
        kind: 'street',
        points: [
          [19.941, 50.0538],
          [19.9428, 50.0495],
          [19.9445, 50.0455],
        ],
        labelAt: 1,
      },
      {
        id: 'krk-pawia',
        name: 'ul. Pawia / Basztowa',
        kind: 'avenue',
        points: [
          [19.934, 50.0645],
          [19.942, 50.066],
          [19.9475, 50.0685],
        ],
        labelAt: 1,
      },
      {
        id: 'krk-pilsudskiego',
        name: 'ul. Piłsudskiego',
        kind: 'street',
        points: [
          [19.920, 50.0598],
          [19.932, 50.0608],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'krk-glowny', name: 'Stazione Kraków Główny', kind: 'station', lon: 19.9476, lat: 50.0683 },
      { id: 'krk-ponte-debnicki', name: 'Ponte Dębnicki', kind: 'bridge', lon: 19.9278, lat: 50.0525 },
      { id: 'krk-passerella-bernatka', name: 'Passerella Bernatka', kind: 'bridge', lon: 19.9488, lat: 50.0472 },
      { id: 'krk-plac-nowy', name: 'Plac Nowy', kind: 'square', lon: 19.9447, lat: 50.0517 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 19.9378, lat: 50.0609 },
      { name: 'WAWEL', lon: 19.9355, lat: 50.0532 },
      { name: 'KAZIMIERZ', lon: 19.946, lat: 50.0504 },
      { name: 'PODGÓRZE', lon: 19.9565, lat: 50.045 },
      { name: 'NOWA HUTA', lon: 20.036, lat: 50.0705 },
    ],
  },

  varsavia: {
    historicCoreRadiusKm: 3.25,
    historicCoreCenter: [21.012, 52.238],
    waters: [
      {
        id: 'wisla-waw',
        name: 'Fiume Vistola (Wisła)',
        kind: 'river',
        widthKm: 0.36,
        points: [
          [21.002, 52.278],
          [21.014, 52.262],
          [21.023, 52.25],
          [21.031, 52.241],
          [21.039, 52.231],
          [21.046, 52.218],
          [21.058, 52.198],
          [21.084, 52.172],
          [21.106, 52.155],
        ],
      },
    ],
    greens: [
      {
        id: 'lazienki-park',
        name: 'Parco Łazienki',
        points: [
          [21.026, 52.219],
          [21.039, 52.218],
          [21.041, 52.208],
          [21.027, 52.209],
        ],
      },
      {
        id: 'ogrod-saski',
        name: 'Giardino Sassone',
        points: [
          [21.005, 52.242],
          [21.012, 52.242],
          [21.012, 52.239],
          [21.005, 52.239],
        ],
      },
      {
        id: 'wilanow-park',
        name: 'Parco di Wilanów',
        points: [
          [21.088, 52.168],
          [21.097, 52.167],
          [21.096, 52.161],
          [21.087, 52.162],
        ],
      },
    ],
    axes: [
      {
        id: 'trakt-krolewski-waw',
        name: 'Strada Reale (Trakt Królewski)',
        kind: 'royal-route',
        points: [
          [21.0122, 52.2497],
          [21.0145, 52.2475],
          [21.0168, 52.2389],
          [21.0198, 52.2328],
          [21.024, 52.225],
          [21.031, 52.2165],
          [21.052, 52.195],
          [21.0905, 52.1652],
        ],
      },
    ],
    streets: [
      {
        id: 'waw-jerozolimskie',
        name: 'Al. Jerozolimskie',
        kind: 'avenue',
        points: [
          [20.975, 52.224],
          [21.003, 52.2285],
          [21.024, 52.2325],
          [21.044, 52.2375],
        ],
        labelAt: 1,
      },
      {
        id: 'waw-marszalkowska',
        name: 'ul. Marszałkowska',
        kind: 'avenue',
        points: [
          [21.002, 52.245],
          [21.0085, 52.235],
          [21.014, 52.221],
        ],
        labelAt: 1,
      },
      {
        id: 'waw-solidarnosci',
        name: 'Al. Solidarności',
        kind: 'avenue',
        points: [
          [20.975, 52.239],
          [21.008, 52.246],
          [21.038, 52.255],
        ],
        labelAt: 1,
      },
      {
        id: 'waw-swietokrzyska',
        name: 'ul. Świętokrzyska',
        kind: 'street',
        points: [
          [20.994, 52.2355],
          [21.011, 52.2368],
          [21.026, 52.2392],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'waw-centralna', name: 'Stazione Warszawa Centralna', kind: 'station', lon: 21.0033, lat: 52.2289 },
      { id: 'waw-poniatowskiego', name: 'Ponte Poniatowskiego', kind: 'bridge', lon: 21.0368, lat: 52.2354 },
      { id: 'waw-slasko-dabrowski', name: 'Ponte Śląsko-Dąbrowski', kind: 'bridge', lon: 21.0215, lat: 52.2498 },
      { id: 'waw-plac-zamkowy', name: 'Plac Zamkowy', kind: 'square', lon: 21.0138, lat: 52.2474 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 21.011, lat: 52.2525 },
      { name: 'MURANÓW', lon: 20.992, lat: 52.251 },
      { name: 'ŚRÓDMIEŚCIE', lon: 21.008, lat: 52.230 },
      { name: 'POWIŚLE', lon: 21.026, lat: 52.240 },
      { name: 'PRAGA', lon: 21.038, lat: 52.256 },
      { name: 'ŁAZIENKI', lon: 21.034, lat: 52.212 },
      { name: 'WILANÓW', lon: 21.090, lat: 52.162 },
    ],
  },

  breslavia: {
    historicCoreRadiusKm: 2.3,
    historicCoreCenter: [17.043, 51.111],
    waters: [
      {
        id: 'odra-main-wro',
        name: 'Fiume Odra',
        kind: 'river',
        widthKm: 0.12,
        points: [
          [17.015, 51.12],
          [17.028, 51.1162],
          [17.037, 51.1152],
          [17.045, 51.1135],
          [17.054, 51.1095],
          [17.067, 51.102],
          [17.088, 51.097],
        ],
      },
      {
        id: 'odra-north-wro',
        name: 'Canale Stara Odra',
        kind: 'river',
        widthKm: 0.08,
        points: [
          [17.064, 51.104],
          [17.068, 51.114],
          [17.058, 51.123],
          [17.042, 51.125],
          [17.026, 51.121],
        ],
      },
      {
        id: 'fosa-wro',
        name: 'Fossato cittadino (Fosa Miejska)',
        kind: 'river',
        widthKm: 0.03,
        points: [
          [17.023, 51.113],
          [17.024, 51.106],
          [17.032, 51.1045],
          [17.042, 51.1065],
          [17.047, 51.1118],
        ],
      },
    ],
    greens: [
      {
        id: 'szczytnicki-wro',
        name: 'Parco Szczytnicki',
        points: [
          [17.074, 51.1165],
          [17.087, 51.116],
          [17.088, 51.106],
          [17.074, 51.106],
        ],
      },
      {
        id: 'poludniowy-wro',
        name: 'Giardino Botanico',
        points: [
          [17.046, 51.1175],
          [17.051, 51.1175],
          [17.051, 51.1145],
          [17.046, 51.1145],
        ],
      },
    ],
    axes: [
      {
        id: 'rynek-ostrow-axis',
        name: 'Asse Rynek — Ostrów Tumski',
        kind: 'promenade',
        points: [
          [17.0246, 51.1088],
          [17.0319, 51.1097],
          [17.0365, 51.1135],
          [17.0402, 51.1148],
          [17.0448, 51.1145],
        ],
      },
    ],
    streets: [
      {
        id: 'wro-swidnicka',
        name: 'ul. Świdnicka',
        kind: 'street',
        points: [
          [17.032, 51.109],
          [17.0328, 51.104],
          [17.0345, 51.099],
        ],
        labelAt: 1,
      },
      {
        id: 'wro-kazimierza',
        name: 'ul. Kazimierza Wielkiego',
        kind: 'avenue',
        points: [
          [17.023, 51.110],
          [17.033, 51.1072],
          [17.043, 51.1078],
        ],
        labelAt: 1,
      },
      {
        id: 'wro-curie',
        name: 'ul. Skłodowskiej-Curie / Wróblewskiego',
        kind: 'avenue',
        points: [
          [17.0525, 51.1095],
          [17.064, 51.1075],
          [17.078, 51.1062],
        ],
        labelAt: 1,
      },
      {
        id: 'wro-pilsudskiego',
        name: 'ul. Piłsudskiego',
        kind: 'avenue',
        points: [
          [17.022, 51.1008],
          [17.0365, 51.0992],
          [17.048, 51.101],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'wro-glowny', name: 'Stazione Wrocław Główny', kind: 'station', lon: 17.0366, lat: 51.0987 },
      { id: 'wro-tumski-bridge', name: 'Most Tumski', kind: 'bridge', lon: 17.0422, lat: 51.1148 },
      { id: 'wro-grunwaldzki', name: 'Most Grunwaldzki', kind: 'bridge', lon: 17.0525, lat: 51.1095 },
      { id: 'wro-plac-solny', name: 'Plac Solny', kind: 'square', lon: 17.0295, lat: 51.1088 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 17.0315, lat: 51.1082 },
      { name: 'OSTRÓW TUMSKI', lon: 17.0455, lat: 51.1162 },
      { name: 'SZCZYTNICKI', lon: 17.080, lat: 51.1135 },
      { name: 'ZOO & AFRYKARIUM', lon: 17.074, lat: 51.1025 },
    ],
  },

  danzica: {
    historicCoreRadiusKm: 1.8,
    historicCoreCenter: [18.653, 54.3515],
    waters: [
      {
        id: 'motlawa-gdn',
        name: 'Fiume Motława',
        kind: 'river',
        widthKm: 0.08,
        points: [
          [18.653, 54.340],
          [18.657, 54.347],
          [18.6585, 54.3515],
          [18.6615, 54.3575],
          [18.665, 54.365],
        ],
      },
      {
        id: 'martwa-wisla-gdn',
        name: 'Martwa Wisła e Porto',
        kind: 'river',
        widthKm: 0.24,
        points: [
          [18.654, 54.359],
          [18.663, 54.371],
          [18.664, 54.388],
          [18.666, 54.403],
          [18.662, 54.414],
        ],
      },
      {
        id: 'zatoka-gdanska',
        name: 'Baia di Danzica (Mar Baltico)',
        kind: 'sea',
        closed: true,
        points: [
          [18.56, 54.455],
          [18.74, 54.455],
          [18.74, 54.408],
          [18.685, 54.405],
          [18.662, 54.413],
          [18.63, 54.414],
          [18.595, 54.426],
          [18.56, 54.442],
        ],
      },
    ],
    greens: [
      {
        id: 'oliwa-park-gdn',
        name: 'Parco di Oliwa',
        points: [
          [18.554, 54.414],
          [18.566, 54.414],
          [18.566, 54.407],
          [18.554, 54.407],
        ],
      },
    ],
    axes: [
      {
        id: 'trakt-krolewski-gdn',
        name: 'Via Regia (Długa — Długi Targ)',
        kind: 'royal-route',
        points: [
          [18.647, 54.3498],
          [18.6512, 54.3491],
          [18.6531, 54.3486],
          [18.6565, 54.3482],
        ],
      },
    ],
    streets: [
      {
        id: 'gdn-waly',
        name: 'Wały Jagiellońskie',
        kind: 'avenue',
        points: [
          [18.6455, 54.347],
          [18.6458, 54.352],
          [18.646, 54.3575],
        ],
        labelAt: 1,
      },
      {
        id: 'gdn-grunwaldzka',
        name: 'Al. Zwycięstwa / Grunwaldzka',
        kind: 'avenue',
        points: [
          [18.645, 54.358],
          [18.62, 54.376],
          [18.59, 54.395],
          [18.564, 54.411],
        ],
        labelAt: 1,
      },
      {
        id: 'gdn-mariacka',
        name: 'ul. Mariacka',
        kind: 'street',
        points: [
          [18.6534, 54.3495],
          [18.6572, 54.3495],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'gdn-glowny', name: 'Stazione Gdańsk Główny', kind: 'station', lon: 18.6441, lat: 54.3558 },
      { id: 'gdn-zielony-most', name: 'Ponte Verde (Zielony Most)', kind: 'bridge', lon: 18.6568, lat: 54.3482 },
      { id: 'gdn-targ-weglowy', name: 'Targ Węglowy', kind: 'square', lon: 18.648, lat: 54.3502 },
    ],
    districts: [
      { name: 'GŁÓWNE MIASTO', lon: 18.651, lat: 54.3472 },
      { name: 'STARE MIASTO', lon: 18.649, lat: 54.3552 },
      { name: 'STOCZNIA', lon: 18.651, lat: 54.363 },
      { name: 'OLIWA', lon: 18.559, lat: 54.411 },
      { name: 'WESTERPLATTE', lon: 18.671, lat: 54.407 },
    ],
  },

  poznan: {
    historicCoreRadiusKm: 2.5,
    historicCoreCenter: [16.938, 52.408],
    waters: [
      {
        id: 'warta-poz',
        name: 'Fiume Warta',
        kind: 'river',
        widthKm: 0.11,
        points: [
          [16.937, 52.388],
          [16.942, 52.401],
          [16.944, 52.411],
          [16.947, 52.423],
          [16.952, 52.435],
        ],
      },
      {
        id: 'malta-lake-poz',
        name: 'Lago Malta',
        kind: 'lake',
        closed: true,
        points: [
          [16.960, 52.405],
          [16.988, 52.404],
          [16.989, 52.401],
          [16.961, 52.402],
        ],
      },
    ],
    greens: [
      {
        id: 'cytadela-poz',
        name: 'Parco della Cittadella',
        points: [
          [16.928, 52.424],
          [16.941, 52.424],
          [16.942, 52.417],
          [16.929, 52.417],
        ],
      },
    ],
    axes: [
      {
        id: 'royal-imperial-poz',
        name: 'Percorso Reale-Imperiale',
        kind: 'royal-route',
        points: [
          [16.9191, 52.4077],
          [16.9292, 52.4087],
          [16.9339, 52.4083],
          [16.949, 52.4114],
        ],
      },
    ],
    streets: [
      {
        id: 'poz-sw-marcin',
        name: 'ul. Święty Marcin',
        kind: 'avenue',
        points: [
          [16.914, 52.4075],
          [16.926, 52.4066],
          [16.933, 52.406],
        ],
        labelAt: 1,
      },
      {
        id: 'poz-garbary',
        name: 'ul. Garbary',
        kind: 'avenue',
        points: [
          [16.938, 52.402],
          [16.939, 52.412],
          [16.940, 52.419],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'poz-glowny', name: 'Stazione Poznań Główny', kind: 'station', lon: 16.912, lat: 52.4022 },
      { id: 'poz-most-chrobry', name: 'Most Bolesława Chrobrego', kind: 'bridge', lon: 16.944, lat: 52.4112 },
      { id: 'poz-plac-wolnosci', name: 'Plac Wolności', kind: 'square', lon: 16.9278, lat: 52.408 },
    ],
    districts: [
      { name: 'STARY RYNEK', lon: 16.9335, lat: 52.4068 },
      { name: 'OSTRÓW TUMSKI', lon: 16.9495, lat: 52.413 },
      { name: 'LAGO MALTA', lon: 16.974, lat: 52.4065 },
    ],
  },

  torun: {
    historicCoreRadiusKm: 1.6,
    historicCoreCenter: [18.605, 53.010],
    waters: [
      {
        id: 'wisla-torun',
        name: 'Fiume Vistola (Wisła)',
        kind: 'river',
        widthKm: 0.25,
        points: [
          [18.582, 53.005],
          [18.604, 53.0062],
          [18.622, 53.009],
          [18.645, 53.014],
        ],
      },
    ],
    greens: [
      {
        id: 'kepa-bazarowa',
        name: 'Isola Kępa Bazarowa',
        points: [
          [18.601, 53.0045],
          [18.613, 53.0055],
          [18.613, 53.0028],
          [18.601, 53.002],
        ],
      },
    ],
    axes: [
      {
        id: 'walls-torun',
        name: 'Mura sulla Vistola',
        kind: 'promenade',
        points: [
          [18.599, 53.008],
          [18.605, 53.0075],
          [18.612, 53.0095],
        ],
      },
    ],
    streets: [
      {
        id: 'torun-szeroka',
        name: 'ul. Szeroka / Królowej Jadwigi',
        kind: 'street',
        points: [
          [18.6046, 53.0102],
          [18.6085, 53.0105],
          [18.612, 53.0113],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'torun-miasto', name: 'Stazione Toruń Miasto', kind: 'station', lon: 18.6145, lat: 53.0138 },
      { id: 'torun-pilsudskiego', name: 'Ponte Piłsudskiego', kind: 'bridge', lon: 18.5975, lat: 53.0055 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 18.6045, lat: 53.0112 },
      { name: 'NOWE MIASTO', lon: 18.6115, lat: 53.0118 },
    ],
  },

  lublino: {
    historicCoreRadiusKm: 2.2,
    historicCoreCenter: [22.571, 51.249],
    waters: [
      {
        id: 'bystrzyca-lub',
        name: 'Fiume Bystrzyca',
        kind: 'river',
        widthKm: 0.05,
        points: [
          [22.555, 51.233],
          [22.572, 51.244],
          [22.581, 51.253],
          [22.596, 51.264],
        ],
      },
    ],
    greens: [
      {
        id: 'ogrod-saski-lub',
        name: 'Giardino Sassone',
        points: [
          [22.543, 51.251],
          [22.551, 51.251],
          [22.551, 51.246],
          [22.543, 51.246],
        ],
      },
    ],
    axes: [
      {
        id: 'jagellonic-lub',
        name: 'Via Regia — Collina del Castello',
        kind: 'royal-route',
        points: [
          [22.564, 51.2476],
          [22.5685, 51.2466],
          [22.5717, 51.2505],
          [22.575, 51.2511],
        ],
      },
    ],
    streets: [
      {
        id: 'lub-krakowskie',
        name: 'Krakowskie Przedmieście',
        kind: 'avenue',
        points: [
          [22.549, 51.2485],
          [22.561, 51.2478],
          [22.5685, 51.2466],
        ],
        labelAt: 1,
      },
      {
        id: 'lub-al-unii',
        name: 'Al. Unii Lubelskiej',
        kind: 'avenue',
        points: [
          [22.574, 51.243],
          [22.5765, 51.251],
          [22.5755, 51.256],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'lub-glowny', name: 'Stazione Lublin Główny', kind: 'station', lon: 22.569, lat: 51.2315 },
      { id: 'lub-plac-litewski', name: 'Plac Litewski', kind: 'square', lon: 22.5605, lat: 51.248 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 22.573, lat: 51.2492 },
      { name: 'ZAMEK (CASTELLO)', lon: 22.5722, lat: 51.252 },
      { name: 'MAJDANEK', lon: 22.599, lat: 51.224 },
    ],
  },

  lodz: {
    historicCoreRadiusKm: 3.5,
    historicCoreCenter: [19.456, 51.768],
    waters: [],
    greens: [
      {
        id: 'lagiewniki-lodz',
        name: 'Foresta di Łagiewniki',
        points: [
          [19.465, 51.842],
          [19.505, 51.842],
          [19.505, 51.825],
          [19.465, 51.825],
        ],
      },
      {
        id: 'zrodliska-lodz',
        name: 'Parco Źródliska',
        points: [
          [19.471, 51.758],
          [19.480, 51.758],
          [19.480, 51.753],
          [19.471, 51.753],
        ],
      },
    ],
    axes: [
      {
        id: 'piotrkowska-axis',
        name: 'Ulica Piotrkowska',
        kind: 'promenade',
        points: [
          [19.4547, 51.7765],
          [19.456, 51.7669],
          [19.4585, 51.7535],
        ],
      },
    ],
    streets: [
      {
        id: 'lodz-pilsudskiego',
        name: 'Al. Piłsudskiego',
        kind: 'avenue',
        points: [
          [19.442, 51.759],
          [19.457, 51.7585],
          [19.478, 51.758],
        ],
        labelAt: 1,
      },
      {
        id: 'lodz-ogrodowa',
        name: 'ul. Ogrodowa',
        kind: 'street',
        points: [
          [19.442, 51.7795],
          [19.454, 51.7785],
        ],
        labelAt: 0,
      },
    ],
    landmarks: [
      { id: 'lodz-fabryczna', name: 'Stazione Łódź Fabryczna', kind: 'station', lon: 19.469, lat: 51.7695 },
      { id: 'lodz-plac-wolnosci', name: 'Plac Wolności', kind: 'square', lon: 19.4547, lat: 51.7766 },
    ],
    districts: [
      { name: 'MANUFAKTURA', lon: 19.4465, lat: 51.782 },
      { name: 'PIOTRKOWSKA', lon: 19.456, lat: 51.765 },
      { name: 'KSIĘŻY MŁYN', lon: 19.476, lat: 51.752 },
    ],
  },

  stettino: {
    historicCoreRadiusKm: 1.8,
    historicCoreCenter: [14.559, 53.427],
    waters: [
      {
        id: 'odra-stettino',
        name: 'Fiume Odra Occidentale',
        kind: 'river',
        widthKm: 0.18,
        points: [
          [14.557, 53.415],
          [14.562, 53.423],
          [14.567, 53.4295],
          [14.573, 53.438],
        ],
      },
    ],
    greens: [
      {
        id: 'jasne-blonia',
        name: 'Parco Jasne Błonia',
        points: [
          [14.535, 53.443],
          [14.544, 53.442],
          [14.548, 53.436],
          [14.539, 53.435],
        ],
      },
    ],
    axes: [
      {
        id: 'waly-chrobrego-axis',
        name: 'Lungofiume Wały Chrobrego',
        kind: 'promenade',
        points: [
          [14.5646, 53.4293],
          [14.5653, 53.4296],
          [14.561, 53.426],
        ],
      },
    ],
    streets: [
      {
        id: 'stettino-niepodleglosci',
        name: 'Al. Niepodległości',
        kind: 'avenue',
        points: [
          [14.550, 53.4215],
          [14.554, 53.426],
          [14.556, 53.430],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'stettino-glowny', name: 'Stazione Szczecin Główny', kind: 'station', lon: 14.5508, lat: 53.4186 },
      { id: 'stettino-trasa-zamkowa', name: 'Ponte Trasa Zamkowa', kind: 'bridge', lon: 14.5638, lat: 53.4262 },
    ],
    districts: [
      { name: 'STARE MIASTO', lon: 14.558, lat: 53.4245 },
      { name: 'WAŁY CHROBREGO', lon: 14.566, lat: 53.431 },
    ],
  },

  zamosc: {
    historicCoreRadiusKm: 1.4,
    historicCoreCenter: [23.253, 50.7185],
    waters: [
      {
        id: 'labunka-zamosc',
        name: 'Fiume Łabuńka',
        kind: 'river',
        widthKm: 0.03,
        points: [
          [23.242, 50.712],
          [23.254, 50.713],
          [23.266, 50.714],
        ],
      },
    ],
    greens: [
      {
        id: 'park-miejski-zamosc',
        name: 'Parco sui Bastioni',
        points: [
          [23.253, 50.722],
          [23.259, 50.721],
          [23.258, 50.716],
          [23.254, 50.716],
        ],
      },
    ],
    axes: [
      {
        id: 'bastioni-zamosc',
        name: 'Cinta Bastionata Rinascimentale',
        kind: 'wall-ring',
        closed: true,
        points: [
          [23.2485, 50.7195],
          [23.2525, 50.7215],
          [23.2575, 50.7202],
          [23.2578, 50.7162],
          [23.2522, 50.7152],
          [23.2482, 50.717],
        ],
      },
    ],
    streets: [
      {
        id: 'zamosc-grodzka',
        name: 'ul. Grodzka / Akademicka',
        kind: 'street',
        points: [
          [23.2495, 50.7176],
          [23.253, 50.7178],
          [23.2565, 50.718],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'zamosc-rynek', name: 'Rynek Wielki', kind: 'square', lon: 23.2531, lat: 50.7178 },
    ],
    districts: [{ name: 'CITTÀ IDEALE', lon: 23.253, lat: 50.7182 }],
  },

  katowice: {
    historicCoreRadiusKm: 4.5,
    historicCoreCenter: [19.025, 50.264],
    waters: [],
    greens: [
      {
        id: 'park-slaski',
        name: 'Parco della Slesia (Park Śląski)',
        points: [
          [18.972, 50.295],
          [18.998, 50.295],
          [18.998, 50.275],
          [18.972, 50.275],
        ],
      },
    ],
    axes: [],
    streets: [
      {
        id: 'kat-chorzowska',
        name: 'Al. Roździeńskiego / Chorzowska',
        kind: 'avenue',
        points: [
          [18.985, 50.273],
          [19.024, 50.2665],
          [19.055, 50.264],
        ],
        labelAt: 1,
      },
    ],
    landmarks: [
      { id: 'kat-glowny', name: 'Stazione Katowice Główny', kind: 'station', lon: 19.0174, lat: 50.2577 },
      { id: 'kat-rynek', name: 'Rynek', kind: 'square', lon: 19.0216, lat: 50.2587 },
    ],
    districts: [
      { name: 'PARCO DELLA SLESIA', lon: 18.984, lat: 50.289 },
      { name: 'STREFA KULTURY', lon: 19.030, lat: 50.266 },
      { name: 'NIKISZOWIEC', lon: 19.082, lat: 50.244 },
    ],
  },
};
