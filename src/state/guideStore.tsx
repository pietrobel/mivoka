import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { COUNTRIES, COUNTRY_BY_ID } from '../data/countries';
import {
  City,
  CountryDescriptor,
  CountryId,
  CountryMapData,
  CulturalEssay,
  GuidePack,
  InstalledGuideMeta,
  Itinerary,
  OfficialResource,
  Place,
  PracticalSection,
  RemoteGuideMeta,
  UnescoSite,
  Voivodeship,
} from '../types/guide';
import { CityMapGeometry } from '../types/cityMap';
import {
  fetchGuidePackOnline,
  fetchRemoteGuideCatalog,
  installOrUpdateGuidePack,
  listInstalledGuidesMeta,
  loadInstalledGuidePack,
  removeInstalledGuidePack,
  saveGuidePackOffline,
} from '../utils/guidePackManager';

const ACTIVE_COUNTRY_KEY = 'mivoka_active_country_v1';
const LEGACY_TRIP_KEY = 'mivoka_trip_v1';

export function projectCountryLonLat(
  projection: CountryMapData['projection'],
  lon: number,
  lat: number
): [number, number] {
  const x =
    projection.offsetX +
    (lon - projection.originLon) * projection.cosLat * projection.scale;
  const y =
    projection.offsetY + (projection.originLat - lat) * projection.scale;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

export function readUrlRequestedCountry(): CountryId | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('guida') || params.get('country') || '').toLowerCase();
    if (param === 'polonia' || param === 'germania') return param;
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (hash === 'polonia' || hash === 'germania') return hash;
  } catch {
    // Ignora errori URL
  }
  return null;
}

function updateUrlCountryParam(countryId: CountryId | null) {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (countryId) {
      url.searchParams.set('guida', countryId);
    } else {
      url.searchParams.delete('guida');
      url.searchParams.delete('country');
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}`);
  } catch {
    // Ignora errori history API
  }
}

interface GuideContextValue {
  countries: CountryDescriptor[];
  activeCountryId: CountryId;
  activeCountry: CountryDescriptor;
  activePack: GuidePack | null;
  initializing: boolean;
  hasAnyInstalledGuide: boolean;
  installedGuides: Record<string, InstalledGuideMeta>;
  remoteCatalog: Record<string, RemoteGuideMeta>;
  updatesAvailable: Record<string, boolean>;
  busyCountryId: CountryId | null;
  progressPercent: number;
  progressMessage: string | null;
  lastCatalogCheckAt: number | null;
  errorMessage: string | null;
  clearError: () => void;

  // Derived active country collections
  voivodeships: Voivodeship[];
  voivodeshipById: Record<string, Voivodeship>;
  cities: City[];
  cityById: Record<string, City>;
  places: Place[];
  placeById: Record<string, Place>;
  unescoSites: UnescoSite[];
  itineraries: Itinerary[];
  culturalEssays: CulturalEssay[];
  practicalSections: PracticalSection[];
  officialResources: OfficialResource[];
  cityMapGeometries: Record<string, CityMapGeometry>;
  mapData: CountryMapData | null;
  getPlacesByCity: (cityId: string) => Place[];
  getPlacesByVoivodeship: (voivodeshipId: string) => Place[];

  // Guide pack actions
  openCountry: (countryId: CountryId) => Promise<boolean>;
  installCountry: (countryId: CountryId) => Promise<boolean>;
  updateCountry: (countryId: CountryId) => Promise<boolean>;
  removeCountry: (countryId: CountryId) => Promise<void>;
  refreshCatalog: () => Promise<Record<string, RemoteGuideMeta> | null>;
  clearUrlCountry: () => void;
}

const GuideContext = createContext<GuideContextValue | null>(null);

function readStoredActiveCountry(): CountryId {
  const fromUrl = readUrlRequestedCountry();
  if (fromUrl) return fromUrl;
  try {
    const raw = window.localStorage.getItem(ACTIVE_COUNTRY_KEY);
    if (raw === 'polonia' || raw === 'germania') return raw;
  } catch {
    // Ignora errori storage
  }
  return 'polonia';
}

function saveStoredActiveCountry(countryId: CountryId) {
  try {
    window.localStorage.setItem(ACTIVE_COUNTRY_KEY, countryId);
  } catch {
    // Ignora errori storage
  }
}

export function GuideProvider({ children }: { children: React.ReactNode }) {
  const [activeCountryId, setActiveCountryId] = useState<CountryId>(() =>
    readStoredActiveCountry()
  );
  const [activePack, setActivePack] = useState<GuidePack | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [installedGuides, setInstalledGuides] = useState<
    Record<string, InstalledGuideMeta>
  >({});
  const [remoteCatalog, setRemoteCatalog] = useState<
    Record<string, RemoteGuideMeta>
  >({});
  const [busyCountryId, setBusyCountryId] = useState<CountryId | null>(null);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState<string | null>(null);
  const [lastCatalogCheckAt, setLastCatalogCheckAt] = useState<number | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inMemoryPacksRef = useRef<Partial<Record<CountryId, GuidePack>>>({});

  const clearError = useCallback(() => setErrorMessage(null), []);
  const clearUrlCountry = useCallback(() => updateUrlCountryParam(null), []);

  const refreshCatalog = useCallback(async () => {
    const cat = await fetchRemoteGuideCatalog();
    if (cat) {
      setRemoteCatalog(cat);
      setLastCatalogCheckAt(Date.now());
    }
    return cat;
  }, []);

  // Bootstrap iniziale da IndexedDB + eventuale paese richiesto da URL (?guida=germania) + controllo catalogo remoto
  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      try {
        const installed = await listInstalledGuidesMeta();
        if (cancelled) return;
        setInstalledGuides(installed);

        const urlCountry = readUrlRequestedCountry();
        const installedIds = Object.keys(installed) as CountryId[];
        const storedId = readStoredActiveCountry();

        if (urlCountry) {
          const cachedPack = await loadInstalledGuidePack(urlCountry);
          if (!cancelled && cachedPack) {
            inMemoryPacksRef.current[urlCountry] = cachedPack;
            setActiveCountryId(urlCountry);
            saveStoredActiveCountry(urlCountry);
            setActivePack(cachedPack);
          } else if (typeof navigator === 'undefined' || navigator.onLine) {
            setBusyCountryId(urlCountry);
            const { pack, byteSize } = await fetchGuidePackOnline(urlCountry);
            if (!cancelled) {
              inMemoryPacksRef.current[urlCountry] = pack;
              setActiveCountryId(urlCountry);
              saveStoredActiveCountry(urlCountry);
              setActivePack(pack);
              const meta = await saveGuidePackOffline(urlCountry, pack, byteSize);
              if (!cancelled && meta) {
                setInstalledGuides((prev) => ({ ...prev, [urlCountry]: meta }));
              }
            }
          }
        } else if (installedIds.length > 0) {
          const targetId = installed[storedId] ? storedId : installedIds[0];
          const pack = await loadInstalledGuidePack(targetId);
          if (!cancelled && pack) {
            inMemoryPacksRef.current[targetId] = pack;
            setActiveCountryId(targetId);
            saveStoredActiveCountry(targetId);
            setActivePack(pack);
          }
        } else {
          // Se l'utente aveva dati legacy della vecchia app Polonia, pre-installa Polonia automaticamente se online
          const hasLegacy =
            typeof window !== 'undefined' &&
            Boolean(window.localStorage.getItem(LEGACY_TRIP_KEY));
          if (hasLegacy && navigator.onLine) {
            setBusyCountryId('polonia');
            const { pack, byteSize } = await fetchGuidePackOnline('polonia');
            if (!cancelled) {
              inMemoryPacksRef.current.polonia = pack;
              setActiveCountryId('polonia');
              saveStoredActiveCountry('polonia');
              setActivePack(pack);
              const meta = await saveGuidePackOffline('polonia', pack, byteSize);
              if (!cancelled && meta) {
                setInstalledGuides({ polonia: meta });
              }
              setBusyCountryId(null);
            }
          }
        }

        const cat = await fetchRemoteGuideCatalog();
        if (!cancelled && cat) {
          setRemoteCatalog(cat);
          setLastCatalogCheckAt(Date.now());
        }
      } catch {
        // Non blocca l'avvio
      } finally {
        if (!cancelled) {
          setInitializing(false);
          setBusyCountryId(null);
        }
      }
    }
    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  const installCountry = useCallback(async (countryId: CountryId) => {
    setErrorMessage(null);
    setBusyCountryId(countryId);
    setProgressPercent(5);
    setProgressMessage(`Avvio scaricamento ${COUNTRY_BY_ID[countryId].nameIt}…`);
    try {
      const { pack, meta } = await installOrUpdateGuidePack(
        countryId,
        (pct, msg) => {
          setProgressPercent(pct);
          setProgressMessage(msg);
        }
      );
      inMemoryPacksRef.current[countryId] = pack;
      setInstalledGuides((prev) => ({ ...prev, [countryId]: meta }));
      setActiveCountryId((prevActive) => {
        if (prevActive === countryId) {
          setActivePack(pack);
        }
        return prevActive;
      });
      return true;
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Errore durante l’installazione offline della guida.'
      );
      return false;
    } finally {
      setBusyCountryId(null);
      setProgressPercent(0);
      setProgressMessage(null);
    }
  }, []);

  const openCountry = useCallback(async (countryId: CountryId) => {
    setErrorMessage(null);

    const memoryPack = inMemoryPacksRef.current[countryId];
    if (memoryPack) {
      setActiveCountryId(countryId);
      saveStoredActiveCountry(countryId);
      updateUrlCountryParam(countryId);
      setActivePack(memoryPack);
      return true;
    }

    const cachedPack = await loadInstalledGuidePack(countryId);
    if (cachedPack) {
      inMemoryPacksRef.current[countryId] = cachedPack;
      setActiveCountryId(countryId);
      saveStoredActiveCountry(countryId);
      updateUrlCountryParam(countryId);
      setActivePack(cachedPack);
      return true;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorMessage(
        `La guida "${COUNTRY_BY_ID[countryId].nameIt}" non è ancora salvata offline. Connettiti a internet per aprirla online.`
      );
      return false;
    }

    setBusyCountryId(countryId);
    setProgressPercent(15);
    setProgressMessage(`Apertura online guida ${COUNTRY_BY_ID[countryId].nameIt}…`);
    try {
      const { pack, byteSize } = await fetchGuidePackOnline(
        countryId,
        (pct, msg) => {
          setProgressPercent(pct);
          setProgressMessage(msg);
        }
      );
      inMemoryPacksRef.current[countryId] = pack;
      setActiveCountryId(countryId);
      saveStoredActiveCountry(countryId);
      updateUrlCountryParam(countryId);
      setActivePack(pack);

      // Salvataggio offline automatico best-effort: non blocca la consultazione online se IndexedDB è limitato
      const meta = await saveGuidePackOffline(countryId, pack, byteSize, (pct, msg) => {
        setProgressPercent(pct);
        setProgressMessage(msg);
      });
      if (meta) {
        setInstalledGuides((prev) => ({ ...prev, [countryId]: meta }));
      }
      return true;
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Impossibile caricare online la guida selezionata.'
      );
      return false;
    } finally {
      setBusyCountryId(null);
      setProgressPercent(0);
      setProgressMessage(null);
    }
  }, []);

  const updateCountry = useCallback(
    async (countryId: CountryId) => {
      const ok = await installCountry(countryId);
      if (ok && activeCountryId === countryId) {
        const refreshed =
          inMemoryPacksRef.current[countryId] ||
          (await loadInstalledGuidePack(countryId));
        if (refreshed) setActivePack(refreshed);
      }
      return ok;
    },
    [activeCountryId, installCountry]
  );

  const removeCountry = useCallback(
    async (countryId: CountryId) => {
      setErrorMessage(null);
      delete inMemoryPacksRef.current[countryId];
      await removeInstalledGuidePack(countryId);
      const nextInstalled = await listInstalledGuidesMeta();
      setInstalledGuides(nextInstalled);
      if (activeCountryId === countryId) {
        const remainingIds = Object.keys(nextInstalled) as CountryId[];
        if (remainingIds.length > 0) {
          const fallbackId = remainingIds[0];
          const fallbackPack = await loadInstalledGuidePack(fallbackId);
          setActiveCountryId(fallbackId);
          saveStoredActiveCountry(fallbackId);
          updateUrlCountryParam(fallbackId);
          setActivePack(fallbackPack);
        } else {
          updateUrlCountryParam(null);
          setActivePack(null);
        }
      }
    },
    [activeCountryId]
  );

  const updatesAvailable = useMemo(() => {
    const out: Record<string, boolean> = {};
    for (const c of COUNTRIES) {
      const inst = installedGuides[c.id];
      const rem = remoteCatalog[c.id];
      if (inst && rem && rem.hash && inst.hash && rem.hash !== inst.hash) {
        out[c.id] = true;
      } else if (inst && rem && rem.version !== inst.version) {
        out[c.id] = true;
      }
    }
    return out;
  }, [installedGuides, remoteCatalog]);

  const activeCountry = COUNTRY_BY_ID[activeCountryId] || COUNTRIES[0];

  const derived = useMemo(() => {
    const voivodeships = activePack?.voivodeships || [];
    const cities = activePack?.cities || [];
    const places = activePack?.places || [];
    const unescoSites = activePack?.unescoSites || [];
    const itineraries = activePack?.itineraries || [];
    const culturalEssays = activePack?.culturalEssays || [];
    const practicalSections = activePack?.practicalSections || [];
    const officialResources = activePack?.officialResources || [];
    const cityMapGeometries = (activePack?.cityMapGeometries || {}) as Record<
      string,
      CityMapGeometry
    >;
    const mapData = activePack?.mapData || null;

    const voivodeshipById: Record<string, Voivodeship> = Object.fromEntries(
      voivodeships.map((v) => [v.id, v])
    );
    const cityById: Record<string, City> = Object.fromEntries(
      cities.map((c) => [c.id, c])
    );
    const placeById: Record<string, Place> = Object.fromEntries(
      places.map((p) => [p.id, p])
    );

    const placesByCityMap = new Map<string, Place[]>();
    const placesByVoivMap = new Map<string, Place[]>();
    for (const p of places) {
      const cArr = placesByCityMap.get(p.cityId);
      if (cArr) cArr.push(p);
      else placesByCityMap.set(p.cityId, [p]);

      const vArr = placesByVoivMap.get(p.voivodeshipId);
      if (vArr) vArr.push(p);
      else placesByVoivMap.set(p.voivodeshipId, [p]);
    }

    return {
      voivodeships,
      voivodeshipById,
      cities,
      cityById,
      places,
      placeById,
      unescoSites,
      itineraries,
      culturalEssays,
      practicalSections,
      officialResources,
      cityMapGeometries,
      mapData,
      getPlacesByCity: (cityId: string) => placesByCityMap.get(cityId) || [],
      getPlacesByVoivodeship: (voivId: string) =>
        placesByVoivMap.get(voivId) || [],
    };
  }, [activePack]);

  const value: GuideContextValue = {
    countries: COUNTRIES,
    activeCountryId,
    activeCountry,
    activePack,
    initializing,
    hasAnyInstalledGuide: Object.keys(installedGuides).length > 0,
    installedGuides,
    remoteCatalog,
    updatesAvailable,
    busyCountryId,
    progressPercent,
    progressMessage,
    lastCatalogCheckAt,
    errorMessage,
    clearError,
    ...derived,
    openCountry,
    installCountry,
    updateCountry,
    removeCountry,
    refreshCatalog,
    clearUrlCountry,
  };

  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>;
}

export function useGuide(): GuideContextValue {
  const ctx = useContext(GuideContext);
  if (!ctx) {
    throw new Error('useGuide deve essere usato dentro GuideProvider');
  }
  return ctx;
}

export function useOptionalGuide(): GuideContextValue | null {
  return useContext(GuideContext);
}
