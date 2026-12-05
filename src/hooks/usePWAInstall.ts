import { useCallback, useEffect, useState } from 'react';
import { usePWAUpdate } from '../utils/pwaUpdater';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type DetectedPlatform =
  | 'android'
  | 'windows'
  | 'ios'
  | 'macos'
  | 'linux'
  | 'other';

function detectEnvironment() {
  if (typeof window === 'undefined') {
    return {
      isStandalone: false,
      isInIframe: false,
      supportsShareApi: false,
      isIOS: false,
      isAndroid: false,
      isWindows: false,
      isMacOS: false,
      isLinux: false,
      isTablet: false,
      isSafari: false,
      isFirefox: false,
      isSamsungBrowser: false,
      isEdge: false,
      platform: 'other' as DetectedPlatform,
    };
  }

  const ua = window.navigator.userAgent.toLowerCase();
  const navPlatform = (window.navigator.platform || '').toLowerCase();
  const maxTouchPoints = window.navigator.maxTouchPoints || 0;

  let isInIframe = false;
  try {
    isInIframe = window.self !== window.top;
  } catch {
    isInIframe = true;
  }

  const supportsShareApi =
    typeof window.navigator.share === 'function' &&
    typeof window.navigator.canShare === 'function';

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;

  const isIOS =
    /iphone|ipad|ipod/.test(ua) ||
    (navPlatform === 'macintel' && maxTouchPoints > 1);
  const isAndroid = /android/.test(ua);
  const isWindows = /windows|win32|win64/.test(ua);
  const isMacOS = !isIOS && /macintosh|mac os x/.test(ua);
  const isLinux = !isAndroid && /linux/.test(ua);

  const isTablet =
    /ipad|tablet|playbook|silk/.test(ua) ||
    (isAndroid && !/mobile/.test(ua)) ||
    (navPlatform === 'macintel' && maxTouchPoints > 1) ||
    (isWindows && maxTouchPoints > 1);

  const isSamsungBrowser = /samsungbrowser/.test(ua);
  const isEdge = /edg|edga|edgios/.test(ua);
  const isFirefox = /firefox|fxios/.test(ua);
  const isSafari =
    /safari/.test(ua) &&
    !/chrome|chromium|crios|fxios|edg|edga|edgios|opr|samsungbrowser/.test(ua);

  // Ordine di priorità: Android -> Windows -> iOS/iPadOS -> macOS -> Linux
  let platform: DetectedPlatform = 'other';
  if (isAndroid) platform = 'android';
  else if (isWindows) platform = 'windows';
  else if (isIOS) platform = 'ios';
  else if (isMacOS) platform = 'macos';
  else if (isLinux) platform = 'linux';

  return {
    isStandalone,
    isInIframe,
    supportsShareApi,
    isIOS,
    isAndroid,
    isWindows,
    isMacOS,
    isLinux,
    isTablet,
    isSafari,
    isFirefox,
    isSamsungBrowser,
    isEdge,
    platform,
  };
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [env, setEnv] = useState(detectEnvironment);
  const [isInstalled, setIsInstalled] = useState(env.isStandalone);
  const { offlineReady: swOfflineReady } = usePWAUpdate();
  const [localOfflineReady, setLocalOfflineReady] = useState(false);

  useEffect(() => {
    const updatedEnv = detectEnvironment();
    setEnv(updatedEnv);
    setIsInstalled(updatedEnv.isStandalone);

    const standaloneQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const handleOfflineReady = () => {
      setLocalOfflineReady(true);
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setLocalOfflineReady(true))
        .catch(() => {});
    }

    standaloneQuery.addEventListener('change', handleDisplayModeChange);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('mivoka:offline-ready', handleOfflineReady);

    return () => {
      standaloneQuery.removeEventListener('change', handleDisplayModeChange);
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('mivoka:offline-ready', handleOfflineReady);
    };
  }, []);

  const install = useCallback(async () => {
    if (!deferredPrompt) return false;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [deferredPrompt]);

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isInIframe: env.isInIframe,
    supportsShareApi: env.supportsShareApi,
    offlineReady: swOfflineReady || localOfflineReady,
    isIOS: env.isIOS,
    isAndroid: env.isAndroid,
    isWindows: env.isWindows,
    isMacOS: env.isMacOS,
    isLinux: env.isLinux,
    isTablet: env.isTablet,
    isSafari: env.isSafari,
    isFirefox: env.isFirefox,
    isSamsungBrowser: env.isSamsungBrowser,
    isEdge: env.isEdge,
    platform: env.platform,
    install,
  };
}
