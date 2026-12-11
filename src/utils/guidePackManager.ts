import { COUNTRY_BY_ID } from '../data/countries';
import {
  CountryId,
  GuidePack,
  InstalledGuideMeta,
  RemoteGuideMeta,
} from '../types/guide';

const DB_NAME = 'mivoka-guide-packs-db';
const DB_VERSION = 1;
const STORE_PACKS = 'packs';
const STORE_META = 'meta';
const PRINTABLE_CACHE_NAME = 'mivoka-printable-html';
const CATALOG_URL = '/guides/index.json';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB non disponibile'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PACKS)) {
        db.createObjectStore(STORE_PACKS);
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Errore apertura IndexedDB'));
  });
}

function txGet<T>(db: IDBDatabase, storeName: string, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function txGetAllEntries<T>(db: IDBDatabase, storeName: string): Promise<Record<string, T>> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const out: Record<string, T> = {};
    const req = store.openCursor();
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        out[String(cursor.key)] = cursor.value as T;
        cursor.continue();
      } else {
        resolve(out);
      }
    };
    req.onerror = () => reject(req.error);
  });
}

function txPut(db: IDBDatabase, storeName: string, key: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txDelete(db: IDBDatabase, storeName: string, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listInstalledGuidesMeta(): Promise<Record<string, InstalledGuideMeta>> {
  try {
    const db = await openDb();
    const map = await txGetAllEntries<InstalledGuideMeta>(db, STORE_META);
    db.close();
    return map;
  } catch {
    return {};
  }
}

export async function loadInstalledGuidePack(countryId: CountryId): Promise<GuidePack | null> {
  try {
    const db = await openDb();
    const pack = await txGet<GuidePack>(db, STORE_PACKS, countryId);
    db.close();
    return pack || null;
  } catch {
    return null;
  }
}

export async function fetchRemoteGuideCatalog(): Promise<Record<string, RemoteGuideMeta> | null> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return null;
  }
  try {
    const res = await fetch(CATALOG_URL, {
      cache: 'no-cache',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { guides?: Record<string, RemoteGuideMeta> };
    return json.guides || null;
  } catch {
    return null;
  }
}

async function cachePrintableHtml(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    const res = await fetch(url, {
      cache: 'no-cache',
    });
    if (!res.ok) return false;
    const cache = await caches.open(PRINTABLE_CACHE_NAME);
    await cache.put(url, res.clone());
    return true;
  } catch {
    return false;
  }
}

async function uncachePrintableHtml(url: string): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open(PRINTABLE_CACHE_NAME);
    await cache.delete(url);
  } catch {
    // Ignora errori pulizia cache
  }
}

export async function fetchGuidePackOnline(
  countryId: CountryId,
  onProgress?: (percent: number, stage: string) => void
): Promise<{ pack: GuidePack; byteSize: number }> {
  const descriptor = COUNTRY_BY_ID[countryId];
  if (!descriptor) {
    throw new Error(`Paese non riconosciuto: ${countryId}`);
  }

  onProgress?.(20, `Caricamento online della guida ${descriptor.nameIt}…`);
  const res = await fetch(descriptor.packUrl, {
    cache: 'no-cache',
  });
  if (!res.ok) {
    throw new Error(`Impossibile aprire la guida ${descriptor.nameIt} (${res.status})`);
  }

  const rawText = await res.text();
  const byteSize = new Blob([rawText]).size;

  onProgress?.(60, `Preparazione schede, mappe e fotografie ${descriptor.nameIt}…`);
  const pack = JSON.parse(rawText) as GuidePack;
  return { pack, byteSize };
}

export async function saveGuidePackOffline(
  countryId: CountryId,
  pack: GuidePack,
  byteSize: number,
  onProgress?: (percent: number, stage: string) => void
): Promise<InstalledGuideMeta | null> {
  const descriptor = COUNTRY_BY_ID[countryId];
  if (!descriptor) return null;

  try {
    onProgress?.(75, `Salvataggio locale ${descriptor.nameIt} per consultazione offline…`);
    const db = await openDb();
    await txPut(db, STORE_PACKS, countryId, pack);

    onProgress?.(88, `Salvataggio copia HTML stampabile offline…`);
    const printableCached = await cachePrintableHtml(descriptor.printableUrl);

    const meta: InstalledGuideMeta = {
      countryId,
      version: pack.version || descriptor.version,
      hash: pack.hash || '',
      byteSize,
      installedAt: new Date().toISOString(),
      printableCached,
    };
    await txPut(db, STORE_META, countryId, meta);
    db.close();
    onProgress?.(100, `Guida ${descriptor.nameIt} pronta online e offline.`);
    return meta;
  } catch {
    // Se IndexedDB è bloccato (es. navigazione privata o iframe restrittivo), l'app resta consultabile online
    return null;
  }
}

export async function installOrUpdateGuidePack(
  countryId: CountryId,
  onProgress?: (percent: number, stage: string) => void
): Promise<{ pack: GuidePack; meta: InstalledGuideMeta }> {
  const descriptor = COUNTRY_BY_ID[countryId];
  if (!descriptor) {
    throw new Error(`Paese non riconosciuto: ${countryId}`);
  }

  const { pack, byteSize } = await fetchGuidePackOnline(countryId, onProgress);

  onProgress?.(75, `Salvataggio archivio ${descriptor.nameIt} per consultazione offline…`);
  const db = await openDb();
  await txPut(db, STORE_PACKS, countryId, pack);

  onProgress?.(88, `Salvataggio copia HTML stampabile offline…`);
  const printableCached = await cachePrintableHtml(descriptor.printableUrl);

  const meta: InstalledGuideMeta = {
    countryId,
    version: pack.version || descriptor.version,
    hash: pack.hash || '',
    byteSize,
    installedAt: new Date().toISOString(),
    printableCached,
  };
  await txPut(db, STORE_META, countryId, meta);
  db.close();

  onProgress?.(100, `Guida ${descriptor.nameIt} pronta offline.`);
  return { pack, meta };
}

export async function removeInstalledGuidePack(countryId: CountryId): Promise<void> {
  const descriptor = COUNTRY_BY_ID[countryId];
  try {
    const db = await openDb();
    await txDelete(db, STORE_PACKS, countryId);
    await txDelete(db, STORE_META, countryId);
    db.close();
  } catch {
    // Ignora se IndexedDB non disponibile
  }
  if (descriptor) {
    await uncachePrintableHtml(descriptor.printableUrl);
  }
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1).replace('.', ',')} MB`;
  const kb = Math.round(bytes / 1024);
  return `${kb} KB`;
}
