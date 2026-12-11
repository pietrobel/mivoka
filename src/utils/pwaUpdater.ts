import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { COUNTRIES } from '../data/countries';

export type PWAUpdateStatus =
  | 'idle'
  | 'checking'
  | 'up-to-date'
  | 'available'
  | 'updating'
  | 'offline'
  | 'error';

export interface PWAUpdateState {
  offlineReady: boolean;
  needRefresh: boolean;
  checking: boolean;
  updating: boolean;
  printableCached: boolean;
  status: PWAUpdateStatus;
  statusMessage: string | null;
  toastVisible: boolean;
  lastCheckedAt: number | null;
}

const initialState: PWAUpdateState = {
  offlineReady: false,
  needRefresh: false,
  checking: false,
  updating: false,
  printableCached: false,
  status: 'idle',
  statusMessage: null,
  toastVisible: false,
  lastCheckedAt: null,
};

let state: PWAUpdateState = { ...initialState };
const listeners = new Set<() => void>();

let initialized = false;
let updateSWFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let swRegistration: ServiceWorkerRegistration | null = null;
let reloadRequested = false;
let autoHideTimer: number | null = null;

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function setState(patch: Partial<PWAUpdateState>) {
  state = { ...state, ...patch };
  emit();
}

function clearAutoHideTimer() {
  if (autoHideTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(autoHideTimer);
    autoHideTimer = null;
  }
}

function scheduleToastAutoHide(ms = 4500) {
  clearAutoHideTimer();
  if (typeof window === 'undefined') return;
  autoHideTimer = window.setTimeout(() => {
    setState({ toastVisible: false });
  }, ms);
}

async function detectPrintableCached() {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open('mivoka-printable-html');
    const keys = await cache.keys();
    if (keys.length > 0) {
      setState({ printableCached: true });
    }
  } catch {
    // Ignore cache inspection errors in restricted contexts
  }
}

async function warmPrintableGuideCache() {
  if (
    typeof window === 'undefined' ||
    !navigator.onLine ||
    !('caches' in window)
  ) {
    return;
  }
  try {
    const cache = await caches.open('mivoka-printable-html');
    const existingKeys = await cache.keys();
    if (existingKeys.length === 0) return;

    for (const country of COUNTRIES) {
      const match = await cache.match(country.printableUrl);
      if (!match) continue;
      const res = await fetch(country.printableUrl, {
        cache: 'no-cache',
        credentials: 'same-origin',
      });
      if (res.ok) {
        await cache.put(country.printableUrl, res.clone());
        setState({ printableCached: true });
      }
    }
  } catch {
    // Non-blocking warm cache
  }
}

async function waitForInstallingWorker(
  reg: ServiceWorkerRegistration,
  timeoutMs = 7000
): Promise<'installed' | 'none'> {
  const installing = reg.installing;
  if (!installing) {
    return reg.waiting ? 'installed' : 'none';
  }
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      cleanup();
      resolve(reg.waiting ? 'installed' : 'none');
    }, timeoutMs);

    const onStateChange = () => {
      if (installing.state === 'installed') {
        cleanup();
        resolve(reg.waiting ? 'installed' : 'none');
      } else if (installing.state === 'redundant') {
        cleanup();
        resolve('none');
      }
    };

    const cleanup = () => {
      window.clearTimeout(timer);
      installing.removeEventListener('statechange', onStateChange);
    };

    installing.addEventListener('statechange', onStateChange);
  });
}

export function initPWAUpdater() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if (!('serviceWorker' in navigator)) {
    return;
  }

  const hadControllerAtBoot = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadRequested) {
      reloadRequested = false;
      window.location.reload();
      return;
    }
    if (hadControllerAtBoot) {
      try {
        const lastReload = Number(
          window.sessionStorage.getItem('mivoka_sw_reloaded_at') || '0'
        );
        if (Date.now() - lastReload > 15000) {
          window.sessionStorage.setItem(
            'mivoka_sw_reloaded_at',
            String(Date.now())
          );
          window.location.reload();
        }
      } catch {
        // Ignora errori sessionStorage
      }
    }
  });

  navigator.serviceWorker.ready
    .then((reg) => {
      swRegistration = reg;
      setState({ offlineReady: true });
      if (navigator.onLine) {
        reg.update().catch(() => {});
      }
      if (reg.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      void detectPrintableCached();
      void warmPrintableGuideCache();
    })
    .catch(() => {});

  updateSWFn = registerSW({
    immediate: true,
    onNeedRefresh() {
      clearAutoHideTimer();
      setState({
        needRefresh: true,
        checking: false,
        status: 'available',
        statusMessage: 'Nuova versione di Mivoka pronta per essere applicata.',
        toastVisible: true,
      });
    },
    onOfflineReady() {
      setState({ offlineReady: true });
      window.dispatchEvent(new CustomEvent('mivoka:offline-ready'));
      void detectPrintableCached();
      void warmPrintableGuideCache();
    },
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        swRegistration = registration;
        if (registration.waiting) {
          setState({
            needRefresh: true,
            status: 'available',
            statusMessage: 'Nuova versione di Mivoka pronta per essere applicata.',
            toastVisible: true,
          });
        }
      }
    },
    onRegisterError() {
      // Silenzioso in ambienti senza supporto SW completo
    },
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) {
      const reg = swRegistration;
      if (reg) {
        reg.update().catch(() => {});
      }
    }
  });
}

export async function applyPWAUpdate() {
  if (typeof window === 'undefined') return;
  clearAutoHideTimer();
  reloadRequested = true;
  setState({
    updating: true,
    checking: false,
    status: 'updating',
    statusMessage: 'Aggiornamento della guida in corso…',
    toastVisible: true,
  });

  try {
    const reg =
      swRegistration || (await navigator.serviceWorker?.getRegistration?.());
    if (updateSWFn) {
      await updateSWFn(true);
    }
    if (reg?.waiting) {
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    // Fallback di sicurezza se il controller non scatta subito o in modalità locale
    window.setTimeout(() => {
      if (reloadRequested) {
        reloadRequested = false;
        window.location.reload();
      }
    }, 1500);
  } catch {
    reloadRequested = false;
    setState({
      updating: false,
      status: 'error',
      statusMessage: 'Impossibile completare il riavvio automatico. Ricarica la pagina.',
      toastVisible: true,
    });
  }
}

export async function checkOrApplyPWAUpdate() {
  if (typeof window === 'undefined') return;
  if (state.checking || state.updating) return;

  clearAutoHideTimer();

  if (state.needRefresh) {
    await applyPWAUpdate();
    return;
  }

  if (!navigator.onLine) {
    setState({
      status: 'offline',
      statusMessage:
        'Sei offline: per aggiornare serve internet. I contenuti salvati sul dispositivo restano pronti.',
      toastVisible: true,
    });
    scheduleToastAutoHide(5500);
    return;
  }

  setState({
    checking: true,
    status: 'checking',
    statusMessage: 'Ricerca aggiornamenti in corso…',
    toastVisible: false,
  });

  try {
    if (!('serviceWorker' in navigator)) {
      setState({
        checking: false,
        status: 'up-to-date',
        lastCheckedAt: Date.now(),
        statusMessage: 'Stai consultando l’ultima versione disponibile.',
        toastVisible: true,
      });
      scheduleToastAutoHide(4000);
      return;
    }

    const reg =
      swRegistration || (await navigator.serviceWorker.getRegistration());

    if (!reg) {
      // Se il SW non era ancora registrato, prova ad aggiornare cache guida stampabile
      await warmPrintableGuideCache();
      setState({
        checking: false,
        status: 'up-to-date',
        lastCheckedAt: Date.now(),
        statusMessage: 'Mivoka è aggiornata all’ultima versione disponibile.',
        toastVisible: true,
      });
      scheduleToastAutoHide(4500);
      return;
    }

    swRegistration = reg;
    await reg.update();

    if (reg.installing) {
      await waitForInstallingWorker(reg);
    }

    await warmPrintableGuideCache();

    if (reg.waiting || state.needRefresh) {
      setState({
        needRefresh: true,
        checking: false,
        status: 'updating',
        statusMessage: 'Nuovo aggiornamento trovato! Applicazione in corso…',
        toastVisible: true,
      });
      await applyPWAUpdate();
      return;
    }

    setState({
      checking: false,
      offlineReady: true,
      status: 'up-to-date',
      lastCheckedAt: Date.now(),
      statusMessage: 'Mivoka è già aggiornata all’ultima versione.',
      toastVisible: true,
    });
    scheduleToastAutoHide(4500);
  } catch {
    setState({
      checking: false,
      status: 'error',
      statusMessage:
        'Controllo aggiornamenti non riuscito. Riprova quando la connessione è stabile.',
      toastVisible: true,
    });
    scheduleToastAutoHide(5000);
  }
}

export function dismissPWAUpdateToast() {
  clearAutoHideTimer();
  setState({ toastVisible: false });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

export function usePWAUpdate() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    ...snapshot,
    checkOrApplyUpdate: checkOrApplyPWAUpdate,
    applyUpdate: applyPWAUpdate,
    dismissToast: dismissPWAUpdateToast,
  };
}
