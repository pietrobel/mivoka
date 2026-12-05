// Gestore client-side della pronuncia polacca tramite Web Speech API (pl-PL)

export type SpeechListener = (speakingKey: string | null) => void;

let currentSpeakingKey: string | null = null;
let currentUtteranceToken = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];
const listeners = new Set<SpeechListener>();
let voicesListenerBound = false;

export function isPolishSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function normalizePolishForSpeech(rawText: string): string {
  return rawText
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function notifyListeners() {
  for (const listener of listeners) {
    listener(currentSpeakingKey);
  }
}

function loadPolishVoices(): SpeechSynthesisVoice[] {
  if (!isPolishSpeechSupported()) return [];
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

function pickBestPolishVoice(): SpeechSynthesisVoice | undefined {
  const voices = loadPolishVoices();
  if (voices.length === 0) return undefined;

  const exactPl = voices.filter(
    (v) => v.lang.toLowerCase() === 'pl-pl' || v.lang.toLowerCase() === 'pl_pl'
  );
  if (exactPl.length > 0) {
    return exactPl.find((v) => v.localService) || exactPl[0];
  }

  return voices.find((v) => v.lang.toLowerCase().startsWith('pl'));
}

export function getSpeakingPolishKey(): string | null {
  return currentSpeakingKey;
}

export function subscribePolishSpeech(listener: SpeechListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function stopPolishSpeech(): void {
  currentUtteranceToken += 1;
  currentSpeakingKey = null;
  notifyListeners();
  if (isPolishSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignora errori SpeechSynthesis
    }
  }
}

export function togglePolishSpeech(rawText: string): boolean {
  const cleanText = normalizePolishForSpeech(rawText);
  if (!cleanText || !isPolishSpeechSupported()) {
    return false;
  }

  const key = cleanText;
  if (currentSpeakingKey === key) {
    stopPolishSpeech();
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
  utterance.lang = 'pl-PL';
  utterance.rate = 0.9;
  utterance.pitch = 1.0;

  const voice = pickBestPolishVoice();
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

  // Sicurezza su browser mobile che occasionalmente non invocano onend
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
