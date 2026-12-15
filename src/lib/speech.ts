import { ContentLanguage, UiLanguage } from '../types.ts';

export interface SpeechControllerState {
  speakingKey: string | null;
}

const BCP47_MAP: Record<UiLanguage, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

let activeFallbackTimer: number | null = null;

export function resolveSpeechLocale(lang: ContentLanguage | UiLanguage, fallbackUiLang: UiLanguage = 'en'): string {
  return BCP47_MAP[lang] || BCP47_MAP[fallbackUiLang] || 'en-IN';
}

export function stopSpeaking(): void {
  if (activeFallbackTimer !== null) {
    window.clearTimeout(activeFallbackTimer);
    activeFallbackTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors in restricted environments
    }
  }
}

/**
 * Speaks text using Web Speech API (kn-IN / hi-IN / en-IN when available)
 * with a deterministic visual-highlight fallback timer so headless or voice-less
 * Android devices still get crisp visual audio-highlight feedback.
 */
export function speakText(
  text: string,
  lang: ContentLanguage | UiLanguage,
  fallbackUiLang: UiLanguage,
  onStart?: () => void,
  onEnd?: () => void
): void {
  stopSpeaking();

  const clean = text.trim();
  if (!clean) {
    onEnd?.();
    return;
  }

  const locale = resolveSpeechLocale(lang, fallbackUiLang);
  const langPrefix = locale.split('-')[0].toLowerCase();
  const estimatedMs = Math.min(Math.max(clean.length * 65, 1600), 9000);

  onStart?.();

  let usedNativeEnd = false;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = locale;
      utterance.rate = 0.92; // Slightly slower & clearer for primary school children

      const voices = synth.getVoices();
      const exactVoice = voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase());
      const prefixVoice = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      const chosenVoice = exactVoice || prefixVoice;
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      utterance.onend = () => {
        if (!usedNativeEnd) {
          usedNativeEnd = true;
          if (activeFallbackTimer !== null) {
            window.clearTimeout(activeFallbackTimer);
            activeFallbackTimer = null;
          }
          onEnd?.();
        }
      };

      utterance.onerror = () => {
        // Let visual highlight fallback finish gracefully rather than failing abruptly
      };

      synth.speak(utterance);
    } catch {
      // Fallback visual highlight timer still handles completion gracefully
    }
  }

  // Graceful fallback timer if speechSynthesis doesn't fire onend (e.g. missing regional voice pack)
  activeFallbackTimer = window.setTimeout(() => {
    if (!usedNativeEnd) {
      usedNativeEnd = true;
      activeFallbackTimer = null;
      onEnd?.();
    }
  }, estimatedMs);
}
