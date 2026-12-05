import { useCallback, useEffect, useState } from 'react';

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

export const IOS_FULLSCREEN_HINT =
  'Per usarla a schermo intero, aggiungila alla schermata Home dal menu di condivisione.';

export function useFullscreen(targetRef?: React.RefObject<HTMLElement | null>) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackHintVisible, setFallbackHintVisible] = useState(false);

  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as FullscreenDocument;
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };
    syncFullscreen();
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const doc = document as FullscreenDocument;
    const activeEl = doc.fullscreenElement || doc.webkitFullscreenElement;

    if (activeEl) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        setIsFullscreen(false);
      }
      return;
    }

    const el = (targetRef?.current || document.documentElement) as FullscreenElement;
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

    if (isStandalone) {
      // Already running as Home Screen standalone web app
      return;
    }

    try {
      if (typeof el.requestFullscreen === 'function') {
        await el.requestFullscreen();
        setFallbackHintVisible(false);
      } else if (typeof el.webkitRequestFullscreen === 'function') {
        await el.webkitRequestFullscreen();
        setFallbackHintVisible(false);
      } else {
        setFallbackHintVisible(true);
      }
    } catch {
      setFallbackHintVisible(true);
    }
  }, [targetRef]);

  const dismissHint = useCallback(() => {
    setFallbackHintVisible(false);
  }, []);

  return {
    isFullscreen,
    fallbackHintVisible,
    toggleFullscreen,
    dismissHint,
  };
}
