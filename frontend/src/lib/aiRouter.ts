import { ClusterAnalytics, GradeLevel, QuestionItem, SubjectType, UiLanguage } from '../types.ts';

export const AI_CACHE_KEY = 'vidyasetu_ai_cache_v1';

export type AiTaskName =
  | 'draft_lesson'
  | 'translate'
  | 'scan_textbook'
  | 'cluster_doubts'
  | 'admin_review'
  | 'cluster_action_plan'
  | 'glossary_define'
  | 'socratic_hint';

export type AiTier = 'cache' | 'browser_ai' | 'cloud_gemini' | 'local_fallback';

export interface AiResult<T> {
  tier: AiTier;
  tierLabel: string;
  data: T;
}

const TIER_LABELS: Record<AiTier, string> = {
  cache: 'Tier 1 · Local Cache',
  browser_ai: 'Tier 2 · On-Device AI',
  cloud_gemini: 'Tier 3 · Cloud Gemini',
  local_fallback: 'Tier 4 · Local Fallback',
};

function readAiCache(): Record<string, unknown> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(AI_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function writeAiCache(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    const current = readAiCache();
    current[key] = value;
    window.localStorage.setItem(AI_CACHE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

function makeCacheKey(task: AiTaskName, language: UiLanguage, payload: Record<string, unknown>): string {
  return `${task}:${language}:${JSON.stringify(payload)}`;
}

// Feature-detect experimental browser on-device prompt API (window.ai.languageModel)
async function tryBrowserAi<T>(
  task: AiTaskName,
  language: UiLanguage,
  payload: Record<string, unknown>
): Promise<T | null> {
  try {
    const win = window as unknown as {
      ai?: {
        languageModel?: {
          create: () => Promise<{ prompt: (s: string) => Promise<string>; destroy?: () => void }>;
        };
      };
    };
    if (!win.ai?.languageModel) return null;
    const session = await win.ai.languageModel.create();
    try {
      const out = await session.prompt(
        `Return ONLY valid JSON for VidyaSetu task "${task}" in language "${language}". Payload: ${JSON.stringify(payload)}`
      );
      return JSON.parse(out) as T;
    } finally {
      session.destroy?.();
    }
  } catch {
    return null;
  }
}

async function tryCloudGemini<T>(
  task: AiTaskName,
  language: UiLanguage,
  payload: Record<string, unknown>
): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, language, payload }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

const LOCAL_GLOSSARY: Record<string, { meaning: string; example: string }> = {
  mangoes: {
    meaning: 'Sweet yellow tropical fruits grown on mango trees.',
    example: 'Asha counted 3 ripe mangoes in the basket.',
  },
  mango: {
    meaning: 'A sweet yellow or green fruit loved in summer.',
    example: 'Touch each mango once as you count.',
  },
  basket: {
    meaning: 'A woven container used to carry fruits or vegetables.',
    example: 'The mangoes are kept inside the basket.',
  },
  leaves: {
    meaning: 'Flat green parts of a plant that make food using sunlight.',
    example: 'Mango leaves are long and smooth.',
  },
  roots: {
    meaning: 'Parts of a plant under the soil that drink water.',
    example: 'Roots hold the plant firmly in the ground.',
  },
  vapour: {
    meaning: 'Water that turns into an invisible gas when warmed by the sun.',
    example: 'Warm pond water rises into the air as vapour.',
  },
  fraction: {
    meaning: 'An equal part of a whole object, like 1/2 or 1/4.',
    example: 'Share one roti into two equal halves.',
  },
  circle: {
    meaning: 'A round flat shape with no corners.',
    example: 'A bicycle wheel looks like a circle.',
  },
  square: {
    meaning: 'A flat shape with 4 equal straight sides and 4 corners.',
    example: 'A classroom floor tile can be a square.',
  },
  triangle: {
    meaning: 'A flat shape with 3 straight sides and 3 corners.',
    example: 'A samosa has a triangle shape.',
  },
  sparrow: {
    meaning: 'A small brown bird often seen near homes and schools.',
    example: 'The little sparrow built a nest in the neem tree.',
  },
  clouds: {
    meaning: 'Groups of tiny water drops floating high in the sky.',
    example: 'Cool clouds bring rain to the village.',
  },
};

function buildLocalFallback(
  task: AiTaskName,
  language: UiLanguage,
  payload: Record<string, unknown>
): unknown {
  switch (task) {
    case 'glossary_define': {
      const wordRaw = String(payload.word || '').toLowerCase().replace(/[^a-z\u0900-\u097f\u0c80-\u0cff]/gi, '');
      const hit = LOCAL_GLOSSARY[wordRaw];
      if (hit) {
        return { word: String(payload.word || ''), meaning: hit.meaning, example: hit.example };
      }
      return {
        word: String(payload.word || ''),
        meaning:
          language === 'kn'
            ? 'ಪಾಠದಲ್ಲಿ ಬಳಸಿರುವ ಮುಖ್ಯ ಶಬ್ದ.'
            : language === 'hi'
            ? 'पाठ में उपयोग किया गया मुख्य शब्द।'
            : 'Key vocabulary word used in this lesson.',
        example:
          language === 'kn'
            ? 'ಈ ಪದವನ್ನು ಜೋರಾಗಿ ಓದಿ ಅಭ್ಯಾಸ ಮಾಡಿ.'
            : language === 'hi'
            ? 'इस शब्द को बोलकर अभ्यास करें।'
            : `Read "${String(payload.word || '')}" aloud in the sentence.`,
      };
    }

    case 'socratic_hint': {
      const prompt = String(payload.prompt || '');
      return {
        hint:
          language === 'kn'
            ? `ಒಮ್ಮೆ ಯೋಚಿಸಿ: "${prompt}" — ಚಿತ್ರದಲ್ಲಿರುವ ವಸ್ತುಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಎಣಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`
            : language === 'hi'
            ? `सोचकर देखें: "${prompt}" — चित्र में दी गई चीज़ों को एक-एक करके गिनें और फिर कोशिश करें।`
            : `Step back and check: "${prompt}" — count each item in the lesson card once and match it to the closest choice.`,
      };
    }

    case 'draft_lesson': {
      const grade = String(payload.grade || 'Class 2') as GradeLevel;
      const subject = String(payload.subject || 'Mathematics') as SubjectType;
      const topic = String(payload.title || 'Count with pebbles').trim() || 'Count with pebbles';
      return {
        title: topic,
        lessonText:
          language === 'kn'
            ? `${grade} ${subject}: ${topic}. ಪ್ರತಿ ವಸ್ತುವನ್ನು ಒಂದೊಂದಾಗಿ ಗಮನಿಸಿ, ಸಂಖ್ಯೆ ಅಥವಾ ಪದವನ್ನು ಜೋರಾಗಿ ಹೇಳಿ.`
            : language === 'hi'
            ? `${grade} ${subject}: ${topic}। हर वस्तु को एक-एक करके देखें और उत्तर बोलकर अभ्यास करें।`
            : `In ${grade} ${subject}, explore "${topic}". Touch or point to each example once and say what you notice aloud.`,
        prompt:
          language === 'kn'
            ? `${topic} ಕುರಿತು 1 ಮತ್ತು 2 ಸೇರಿಸಿದರೆ ಎಷ್ಟಾಗುತ್ತದೆ?`
            : language === 'hi'
            ? `${topic} में 1 और 2 जोड़ने पर कितना होगा?`
            : `In "${topic}", if you have 2 items and add 1 more, how many do you have?`,
        correctAnswer: '3',
      };
    }

    case 'translate': {
      const title = String(payload.title || '');
      const text = String(payload.lessonText || '');
      const prompt = String(payload.prompt || '');
      const target = String(payload.targetLang || language);
      const prefix = target === 'kn' ? '[ಕನ್ನಡ] ' : target === 'hi' ? '[हिन्दी] ' : '[EN] ';
      return {
        title: title.replace(/^\[(EN|ಕನ್ನಡ|हिन्दी)\]\s*/, '') ? `${prefix}${title.replace(/^\[(EN|ಕನ್ನಡ|हिन्दी)\]\s*/, '')}` : title,
        lessonText: `${prefix}${text.replace(/^\[(EN|ಕನ್ನಡ|हिन्दी)\]\s*/, '')}`,
        prompt: `${prefix}${prompt.replace(/^\[(EN|ಕನ್ನಡ|हिन्दी)\]\s*/, '')}`,
      };
    }

    case 'scan_textbook': {
      const fileName = String(payload.fileName || 'textbook-page.jpg');
      return {
        title: `Scanned: ${fileName.replace(/\.[^.]+$/, '')}`,
        lessonText:
          'Extracted draft from downscaled classroom textbook photo (2G/3G safe image compression applied). Review carefully before submitting.',
        prompt: 'What is the main idea shown on this textbook page?',
        correctAnswer: 'Count carefully',
      };
    }

    case 'cluster_doubts': {
      const questions = Array.isArray(payload.questions)
        ? (payload.questions as QuestionItem[])
        : [];
      const groups: Record<string, string[]> = {};
      for (const q of questions) {
        const key = q.subjectLabel || 'General';
        if (!groups[key]) groups[key] = [];
        groups[key].push(q.question);
      }
      return {
        clusters: Object.entries(groups).map(([topic, items]) => ({
          topic,
          count: items.length,
          sample: items[0],
        })),
      };
    }

    case 'admin_review': {
      const title = String(payload.title || '');
      const sizeKb = Number(payload.sizeKb || 0);
      const existingTitles = Array.isArray(payload.existingTitles)
        ? (payload.existingTitles as string[]).map((s) => s.toLowerCase())
        : [];
      const isDuplicate = existingTitles.filter((t) => t === title.toLowerCase()).length > 1;
      return {
        gradeFit: sizeKb < 500 ? 'Good fit (2G/3G lightweight)' : 'Check size (>500 KB)',
        safety: 'Safe for Classes 1–5',
        duplicateCheck: isDuplicate ? 'Possible duplicate title' : 'Unique lesson title',
        recommendation: isDuplicate ? 'Review before approving' : 'Ready to approve',
      };
    }

    case 'cluster_action_plan': {
      const analytics = payload.analytics as ClusterAnalytics | undefined;
      const lowest = analytics
        ? Object.entries(analytics.classStats)
            .map(([grade, s]) => ({
              grade,
              pct: s.started > 0 ? Math.round((s.completed / s.started) * 100) : 0,
            }))
            .sort((a, b) => a.pct - b.pct)[0]
        : { grade: 'Class 1', pct: 62 };

      return {
        headline: `Focus next 7 days on ${lowest.grade} (${lowest.pct}% completion)`,
        actions: [
          `Day 1–2: Distribute printable QR cards for ${lowest.grade} core math & reading packs.`,
          'Day 3–4: Run 15-minute Tap-to-Match group practice in Kannada & Hindi.',
          'Day 5–7: Review newly uploaded teacher PDFs and re-check completion %.',
        ],
      };
    }
  }
}

export async function runAiTask<T>(
  task: AiTaskName,
  language: UiLanguage,
  payload: Record<string, unknown>,
  isOffline: boolean
): Promise<AiResult<T>> {
  const cacheKey = makeCacheKey(task, language, payload);
  const cache = readAiCache();

  // Tier 1: Local Cache
  if (cacheKey in cache) {
    return {
      tier: 'cache',
      tierLabel: TIER_LABELS.cache,
      data: cache[cacheKey] as T,
    };
  }

  // Tier 2: On-Device Browser AI (feature-detected)
  const browserResult = await tryBrowserAi<T>(task, language, payload);
  if (browserResult !== null) {
    writeAiCache(cacheKey, browserResult);
    return {
      tier: 'browser_ai',
      tierLabel: TIER_LABELS.browser_ai,
      data: browserResult,
    };
  }

  // Tier 3: Server-Side Cloud Gemini Proxy (/api/ai)
  if (!isOffline) {
    const cloudResult = await tryCloudGemini<T>(task, language, payload);
    if (cloudResult !== null) {
      writeAiCache(cacheKey, cloudResult);
      return {
        tier: 'cloud_gemini',
        tierLabel: TIER_LABELS.cloud_gemini,
        data: cloudResult,
      };
    }
  }

  // Tier 4: Deterministic Local Fallback
  const fallback = buildLocalFallback(task, language, payload) as T;
  writeAiCache(cacheKey, fallback);
  return {
    tier: 'local_fallback',
    tierLabel: TIER_LABELS.local_fallback,
    data: fallback,
  };
}
