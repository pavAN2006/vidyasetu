import { useCallback, useEffect, useRef, useState } from 'react';
import { Lang } from './types.ts';

const LANG_TO_LOCALE: Record<Lang, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

function selectBestVoice(lang: Lang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const target = LANG_TO_LOCALE[lang].toLowerCase();
  const shortPrefix = lang.toLowerCase();

  return (
    voices.find((v) => v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(shortPrefix)) ||
    (lang === 'en' ? voices.find((v) => v.lang.toLowerCase().startsWith('en')) : null) ||
    null
  );
}

export interface SpeechState {
  activeKey: string | null;
  activeText: string;
  hasNativeVoice: boolean;
  speak: (text: string, lang: Lang, key?: string) => void;
  stop: () => void;
}

export function useSpeechReader(): SpeechState {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [activeText, setActiveText] = useState('');
  const [hasNativeVoice, setHasNativeVoice] = useState(true);
  const fallbackTimerRef = useRef<number | null>(null);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    clearFallbackTimer();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveKey(null);
    setActiveText('');
  }, [clearFallbackTimer]);

  useEffect(() => {
    return () => {
      clearFallbackTimer();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [clearFallbackTimer]);

  const speak = useCallback(
    (text: string, lang: Lang, key = 'default') => {
      const clean = text.trim();
      if (!clean) return;

      // Toggle off if tapping the exact same active Listen button
      if (activeKey === key) {
        stop();
        return;
      }

      clearFallbackTimer();
      setActiveKey(key);
      setActiveText(clean);

      const durationMs = Math.min(8000, Math.max(2200, clean.length * 65));

      if (typeof window === 'undefined') {
        setHasNativeVoice(false);
        return;
      }

      const speechApi = Reflect.get(window, 'speechSynthesis') as SpeechSynthesis | undefined;
      if (!speechApi) {
        setHasNativeVoice(false);
        fallbackTimerRef.current = window.setTimeout(() => {
          setActiveKey(null);
          setActiveText('');
        }, durationMs);
        return;
      }

      try {
        speechApi.cancel();
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = LANG_TO_LOCALE[lang];
        utterance.rate = 0.85;
        utterance.pitch = 1.02;

        const chosenVoice = selectBestVoice(lang);
        setHasNativeVoice(Boolean(chosenVoice));
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          clearFallbackTimer();
          setActiveKey(null);
          setActiveText('');
        };

        utterance.onend = finish;
        utterance.onerror = () => {
          // Graceful visual highlight fallback remains active briefly before clearing
          setHasNativeVoice(false);
          fallbackTimerRef.current = window.setTimeout(finish, Math.min(3500, durationMs));
        };

        // Safety timer in case Android WebView fails to emit onend
        fallbackTimerRef.current = window.setTimeout(finish, durationMs + 3500);
        speechApi.speak(utterance);
      } catch {
        setHasNativeVoice(false);
        fallbackTimerRef.current = window.setTimeout(() => {
          setActiveKey(null);
          setActiveText('');
        }, durationMs);
      }
    },
    [activeKey, clearFallbackTimer, stop]
  );

  return { activeKey, activeText, hasNativeVoice, speak, stop };
}
