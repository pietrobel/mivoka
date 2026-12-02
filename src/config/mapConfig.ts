export type BasemapId = 'carto-voyager' | 'carto-positron' | 'osm-standard';

export type CartoErrorKind = 'missing-key' | 'auth' | 'network' | 'service';

export type CartoConnectionStatus =
  | 'not-requested'
  | 'missing-key'
  | 'checking'
  | 'connected'
  | 'fallback-auth'
  | 'fallback-service'
  | 'fallback-network';

export interface CartoMapError {
  kind: CartoErrorKind;
  message: string;
  httpStatus?: number;
}

export interface BasemapOption {
  id: BasemapId;
  label: string;
  shortLabel: string;
  provider: 'carto' | 'osm';
  cartoStyle?: 'voyager' | 'light_all';
  attribution: string;
  maxZoom: number;
}

export const BASEMAP_STORAGE_KEY = 'mivoka_basemap_v1';
export const DEFAULT_BASEMAP_ID: BasemapId = 'carto-voyager';

/**
 * Firma SHA-256 (e dimensione in byte) della tessera segnaposto "API KEY REQUIRED"
 * restituita da basemaps.cartocdn.com con HTTP 200 quando la chiave manca, non è valida
 * o non è autorizzata sul dominio corrente.
 */
export const CARTO_LIGHT_WATERMARK_SHA256 =
  '69be4aecf9f814ba45d585801a5aa41e79b16fc88eafec5b1954a9f06a69e6be';
export const CARTO_LIGHT_WATERMARK_BYTES = 2049;

export const OSM_STANDARD_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_ATTRIBUTION =
  '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';
export const CARTO_ATTRIBUTION =
  '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors · © <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>';

export const BASEMAP_OPTIONS: readonly BasemapOption[] = [
  {
    id: 'carto-voyager',
    label: 'CARTO Voyager',
    shortLabel: 'CARTO Voyager',
    provider: 'carto',
    cartoStyle: 'voyager',
    attribution: CARTO_ATTRIBUTION,
    maxZoom: 19,
  },
  {
    id: 'carto-positron',
    label: 'CARTO Positron',
    shortLabel: 'CARTO Positron',
    provider: 'carto',
    cartoStyle: 'light_all',
    attribution: CARTO_ATTRIBUTION,
    maxZoom: 19,
  },
  {
    id: 'osm-standard',
    label: 'OpenStreetMap Standard',
    shortLabel: 'OpenStreetMap',
    provider: 'osm',
    attribution: OSM_ATTRIBUTION,
    maxZoom: 19,
  },
] as const;

export const BASEMAP_BY_ID: Record<BasemapId, BasemapOption> = {
  'carto-voyager': BASEMAP_OPTIONS[0],
  'carto-positron': BASEMAP_OPTIONS[1],
  'osm-standard': BASEMAP_OPTIONS[2],
};

/**
 * Legge in modo centralizzato la variabile d'ambiente Vite per CARTO.
 * Nota: le variabili VITE_ vengono incorporate nel bundle client e non sono segrete.
 */
export function getCartoApiKey(): string {
  const raw = import.meta.env.VITE_CARTO_API_KEY;
  if (typeof raw !== 'string') return '';
  return raw.trim();
}

export function hasCartoApiKey(): boolean {
  return getCartoApiKey().length > 0;
}

/**
 * Aggiunge il parametro `key` a qualsiasi URL sotto `basemaps.cartocdn.com`
 * preservando intatti eventuali placeholder Leaflet (`{z}`, `{x}`, `{y}`, `{r}`).
 */
export function appendCartoKey(url: string, apiKey: string): string {
  if (!apiKey || !url.includes('basemaps.cartocdn.com')) {
    return url;
  }
  const encodedKey = encodeURIComponent(apiKey);
  if (/[?&]key=/.test(url)) {
    return url.replace(/([?&]key=)[^&]*/i, `$1${encodedKey}`);
  }
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}key=${encodedKey}`;
}

export function getCartoRasterTileUrl(
  style: 'voyager' | 'light_all',
  apiKey: string
): string {
  const baseUrl = `https://basemaps.cartocdn.com/rastertiles/${style}/{z}/{x}/{y}{r}.png`;
  return appendCartoKey(baseUrl, apiKey);
}

export function getCartoVectorStyleUrl(
  style: 'voyager' | 'light_all',
  apiKey: string
): string {
  const styleSlug = style === 'voyager' ? 'voyager-gl-style' : 'positron-gl-style';
  const baseUrl = `https://basemaps.cartocdn.com/gl/${styleSlug}/style.json`;
  return appendCartoKey(baseUrl, apiKey);
}

/**
 * Singola tessera di verifica (Varsavia centro, z=12) usata una sola volta
 * in caso di errore Leaflet per distinguere errori 401/403, 429/5xx o rete.
 */
export function getCartoProbeTileUrl(
  style: 'voyager' | 'light_all',
  apiKey: string
): string {
  const baseUrl = `https://basemaps.cartocdn.com/rastertiles/${style}/12/2287/1344.png`;
  return appendCartoKey(baseUrl, apiKey);
}

export function isValidBasemapId(value: unknown): value is BasemapId {
  return (
    value === 'carto-voyager' ||
    value === 'carto-positron' ||
    value === 'osm-standard'
  );
}

export function readStoredBasemap(): BasemapId {
  try {
    const saved = window.localStorage.getItem(BASEMAP_STORAGE_KEY);
    if (isValidBasemapId(saved)) {
      return saved;
    }
  } catch {
    // localStorage non disponibile (navigazione privata o restrizioni iframe)
  }
  return DEFAULT_BASEMAP_ID;
}

export function writeStoredBasemap(id: BasemapId): void {
  try {
    window.localStorage.setItem(BASEMAP_STORAGE_KEY, id);
  } catch {
    // Ignora errori di scrittura localStorage
  }
}

export async function isCartoWatermarkBuffer(buffer: ArrayBuffer): Promise<boolean> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    try {
      const digest = await crypto.subtle.digest('SHA-256', buffer);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return hex === CARTO_LIGHT_WATERMARK_SHA256;
    } catch {
      // Fallback sotto
    }
  }
  return buffer.byteLength === CARTO_LIGHT_WATERMARK_BYTES;
}
