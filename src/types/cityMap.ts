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
  labelAt?: number;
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
  historicCoreRadiusKm: number;
  historicCoreCenter?: [number, number];
  waters: CityWaterFeature[];
  greens: CityGreenZone[];
  axes: CityAxisFeature[];
  streets: CityStreetFeature[];
  landmarks: CityReferenceLandmark[];
  districts: CityDistrictLabel[];
}
