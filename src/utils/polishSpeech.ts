// Gestore client-side multilingua della pronuncia locale tramite Web Speech API

export type SpeechListener = (speakingKey: string | null) => void;

let currentSpeakingKey: string | null = null;
let currentUtteranceToken = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];
const listeners = new Set<SpeechListener>();
let voicesListenerBound = false;

export function isNativeSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export const isPolishSpeechSupported = isNativeSpeechSupported;

export function normalizeSpeechText(rawText: string): string {
  return rawText
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const normalizePolishForSpeech = normalizeSpeechText;

function makeSpeechKey(cleanText: string, lang: string): string {
  return `${lang.toLowerCase()}::${cleanText}`;
}

function notifyListeners() {
  for (const listener of listeners) {
    listener(currentSpeakingKey);
  }
}

function loadAvailableVoices(): SpeechSynthesisVoice[] {
  if (!isNativeSpeechSupported()) return [];
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      cachedVoices = voices;
    }
    if (!voicesListenerBound && typeof window.speechSynthesis.addEventListener === 'function') {
      voicesListenerBound = true;
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        try {
          cachedVoices = window.speechSynthesis.getVoices() || [];
        } catch {
          // Ignora errori lettura voci
        }
      });
    }
  } catch {
    // Ignora errori browser
  }
  return cachedVoices;
}

function pickBestVoice(lang = 'pl-PL'): SpeechSynthesisVoice | undefined {
  const voices = loadAvailableVoices();
  if (voices.length === 0) return undefined;

  const target = lang.toLowerCase().replace('_', '-');
  const shortCode = target.split('-')[0];

  const exact = voices.filter(
    (v) => v.lang.toLowerCase().replace('_', '-') === target
  );
  if (exact.length > 0) {
    return exact.find((v) => v.localService) || exact[0];
  }

  return voices.find((v) => v.lang.toLowerCase().startsWith(shortCode));
}

export function getSpeakingNativeKey(): string | null {
  return currentSpeakingKey;
}

export const getSpeakingPolishKey = getSpeakingNativeKey;

export function subscribeNativeSpeech(listener: SpeechListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const subscribePolishSpeech = subscribeNativeSpeech;

export function stopNativeSpeech(): void {
  currentUtteranceToken += 1;
  currentSpeakingKey = null;
  notifyListeners();
  if (isNativeSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignora errori SpeechSynthesis
    }
  }
}

export const stopPolishSpeech = stopNativeSpeech;

export function toggleNativeSpeech(rawText: string, lang = 'pl-PL'): boolean {
  const cleanText = normalizeSpeechText(rawText);
  if (!cleanText || !isNativeSpeechSupported()) {
    return false;
  }

  const key = makeSpeechKey(cleanText, lang);
  if (currentSpeakingKey === key) {
    stopNativeSpeech();
    return true;
  }

  currentUtteranceToken += 1;
  const token = currentUtteranceToken;

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignora errori SpeechSynthesis
  }

  const utterance = new window.SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang;
  utterance.rate = 0.92;
  utterance.pitch = 1.0;

  const voice = pickBestVoice(lang);
  if (voice) {
    utterance.voice = voice;
  }

  currentSpeakingKey = key;
  notifyListeners();

  const clearIfActive = () => {
    if (currentUtteranceToken === token) {
      currentSpeakingKey = null;
      notifyListeners();
    }
  };

  utterance.onend = clearIfActive;
  utterance.onerror = clearIfActive;

  window.setTimeout(() => {
    if (currentUtteranceToken === token && !window.speechSynthesis.speaking) {
      clearIfActive();
    }
  }, 8500);

  try {
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    clearIfActive();
    return false;
  }
}

export function togglePolishSpeech(rawText: string): boolean {
  return toggleNativeSpeech(rawText, 'pl-PL');
}
