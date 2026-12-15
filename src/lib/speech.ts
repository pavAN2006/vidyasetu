import { ContentLanguage, UiLanguage } from '../types.ts';

const BCP47_MAP: Record<UiLanguage, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

let activeFallbackTimer: number | null = null;

export function resolveSpeechLocale(
  lang: ContentLanguage | UiLanguage,
  fallbackUiLang: UiLanguage = 'en'
): string {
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

export interface SpeakResult {
  hasMatchingVoice: boolean;
  locale: string;
}

/**
 * Speaks text using Web Speech API (kn-IN / hi-IN / en-IN when available)
 * and reports whether a matching regional voice pack is present on the device.
 */
export function speakText(
  text: string,
  lang: ContentLanguage | UiLanguage,
  fallbackUiLang: UiLanguage,
  onStart?: () => void,
  onEnd?: () => void
): SpeakResult {
  stopSpeaking();

  const locale = resolveSpeechLocale(lang, fallbackUiLang);
  const langPrefix = locale.split('-')[0].toLowerCase();
  const clean = text.trim();

  if (!clean) {
    onEnd?.();
    return { hasMatchingVoice: false, locale };
  }

  const estimatedMs = Math.min(Math.max(clean.length * 65, 1800), 9000);
  onStart?.();

  let hasMatchingVoice = false;
  let usedNativeEnd = false;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const exactVoice = voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase());
      const prefixVoice = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      const chosenVoice = exactVoice || prefixVoice;
      hasMatchingVoice = Boolean(chosenVoice);

      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = locale;
      utterance.rate = 0.92;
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
        // Fallback timer handles visual highlight completion gracefully
      };

      synth.speak(utterance);
    } catch {
      // Fallback visual highlight timer handles completion gracefully
    }
  }

  activeFallbackTimer = window.setTimeout(() => {
    if (!usedNativeEnd) {
      usedNativeEnd = true;
      activeFallbackTimer = null;
      onEnd?.();
    }
  }, estimatedMs);

  return { hasMatchingVoice, locale };
}
