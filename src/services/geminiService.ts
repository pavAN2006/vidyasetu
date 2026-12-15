import type { LibraryBook } from '../data/libraryCatalog.ts';

const AI_CACHE_KEY = 'vidyasetu_ai_cache_v1';
const SESSION_KEY = 'vidyasetu_gemini_api_key';
const KEY_CHANGE_EVENT = 'vidyasetu-gemini-key-changed';
const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash-lite';
const SYSTEM_INSTRUCTION = `You are a kind, accurate learning assistant for Indian primary-school children in Classes 1–5 (ages 6–11).
Use simple, age-appropriate language. Be encouraging, inclusive, and safe. Never request personal information, give medical/legal advice, or produce harmful content.
Match the requested output language exactly: English (en), Kannada (kn), or Hindi (hi). Do not invent facts not present in the supplied lesson or book details.`;

interface CacheEntry {
  value: unknown;
  savedAt: number;
}

export class GeminiServiceError extends Error {
  constructor(
    message: string,
    readonly code: 'offline' | 'unconfigured' | 'unauthorized' | 'rate_limited' | 'network' | 'invalid_response' | 'request',
  ) {
    super(message);
    this.name = 'GeminiServiceError';
  }
}

const errorMessages = {
  en: {
    offline: 'No saved AI answer is available offline. Switch to Synced Mode to try again.',
    unconfigured: 'Add a Gemini API key in AI Setup to use this feature.',
    unauthorized: 'Gemini rejected this API key. Check it in AI Setup.',
    rate_limited: 'Gemini is busy or the key has reached its limit. Try again later.',
    network: 'Gemini could not connect. Check your connection or use a saved answer.',
    invalid_response: 'Gemini returned an answer that could not be read. Please try again.',
    request: 'Gemini could not complete this request. Please try again.',
  },
  kn: {
    offline: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಿದ AI ಉತ್ತರ ಇಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಸಿಂಕ್ ಮಾಡಿ.',
    unconfigured: 'ಈ ಸೌಲಭ್ಯಕ್ಕಾಗಿ AI ಸೆಟಪ್‌ನಲ್ಲಿ Gemini API ಕೀ ಸೇರಿಸಿ.',
    unauthorized: 'Gemini ಈ API ಕೀಯನ್ನು ತಿರಸ್ಕರಿಸಿದೆ. ಕೀಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    rate_limited: 'Gemini ಬ್ಯುಸಿಯಾಗಿದೆ ಅಥವಾ ಕೀ ಮಿತಿಯನ್ನು ತಲುಪಿದೆ. ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
    network: 'Gemini ಸಂಪರ್ಕಿಸಲಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಉಳಿಸಿದ ಉತ್ತರ ಬಳಸಿ.',
    invalid_response: 'Gemini ಉತ್ತರವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    request: 'Gemini ಈ ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  },
  hi: {
    offline: 'ऑफ़लाइन में कोई सहेजा AI उत्तर नहीं है। फिर से कोशिश करने के लिए सिंक करें।',
    unconfigured: 'इस सुविधा के लिए AI सेटअप में Gemini API कुंजी जोड़ें।',
    unauthorized: 'Gemini ने इस API कुंजी को अस्वीकार किया। कुंजी जाँचें।',
    rate_limited: 'Gemini व्यस्त है या कुंजी की सीमा पूरी हो गई है। बाद में कोशिश करें।',
    network: 'Gemini से कनेक्ट नहीं हो सका। कनेक्शन जाँचें या सहेजा उत्तर उपयोग करें।',
    invalid_response: 'Gemini का उत्तर पढ़ा नहीं जा सका। फिर से कोशिश करें।',
    request: 'Gemini यह अनुरोध पूरा नहीं कर सका। फिर से कोशिश करें।',
  },
} as const;

export function localizedGeminiError(error: unknown, language: 'en' | 'kn' | 'hi') {
  if (error instanceof GeminiServiceError) return errorMessages[language][error.code];
  return error instanceof Error ? error.message : errorMessages[language].request;
}

function configuredBuildKey() {
  return import.meta.env.VITE_GEMINI_API_KEY?.trim() || '';
}

function readSessionKey() {
  try { return typeof sessionStorage === 'undefined' ? '' : sessionStorage.getItem(SESSION_KEY)?.trim() || ''; }
  catch { return ''; }
}

export function getGeminiApiKey() {
  return configuredBuildKey() || readSessionKey();
}

export function getGeminiModel() {
  return MODEL;
}

export function getGeminiAvailability(): { available: boolean; configured: boolean } {
  const configured = Boolean(getGeminiApiKey());
  return { available: configured, configured };
}

export async function checkGeminiAvailability(signal?: AbortSignal): Promise<{ available: boolean; configured: boolean }> {
  if (getGeminiApiKey()) return { available: true, configured: true };
  if (typeof navigator !== 'undefined' && !navigator.onLine) return { available: false, configured: false };
  try {
    const response = await fetch('/api/ai/status', { signal });
    if (!response.ok) return { available: false, configured: false };
    const status = await response.json() as { available?: boolean; configured?: boolean };
    const configured = Boolean(status.configured);
    return { available: configured, configured };
  } catch {
    return { available: false, configured: false };
  }
}

export function setSessionGeminiKey(value: string) {
  const key = value.trim();
  if (!configuredBuildKey()) {
    try {
      if (key) sessionStorage.setItem(SESSION_KEY, key);
      else sessionStorage.removeItem(SESSION_KEY);
      window.dispatchEvent(new Event(KEY_CHANGE_EVENT));
    } catch (error) {
      throw new GeminiServiceError('This browser could not save the key for this session.', 'request');
    }
  }
}

export function addGeminiKeyChangeListener(listener: () => void) {
  window.addEventListener(KEY_CHANGE_EVENT, listener);
  return () => window.removeEventListener(KEY_CHANGE_EVENT, listener);
}

function readCache(): Record<string, CacheEntry> {
  try {
    const raw = localStorage.getItem(AI_CACHE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, CacheEntry> : {};
  } catch {
    return {};
  }
}

function cacheKey(prompt: string, language: string, format: string) {
  const input = `${MODEL}|${language}|${format}|${prompt}`;
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function storeCache(key: string, value: unknown) {
  try {
    const cache = readCache();
    cache[key] = { value, savedAt: Date.now() };
    const recent = Object.entries(cache).sort((a, b) => b[1].savedAt - a[1].savedAt).slice(0, 60);
    localStorage.setItem(AI_CACHE_KEY, JSON.stringify(Object.fromEntries(recent)));
  } catch (error) {
    console.warn('Unable to cache Gemini response locally.', error);
  }
}

export interface GeminiAnswer<T> {
  value: T;
  fromCache: boolean;
}

export async function askGemini<T>({
  prompt,
  language,
  offline = false,
  format = 'text',
}: {
  prompt: string;
  language: 'en' | 'kn' | 'hi';
  offline?: boolean;
  format?: 'text' | 'json';
}): Promise<GeminiAnswer<T>> {
  const key = cacheKey(prompt, language, format);
  const cached = readCache()[key]?.value;
  if (cached !== undefined) return { value: cached as T, fromCache: true };
  if (offline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    throw new GeminiServiceError('No saved AI answer is available offline. Switch to Synced Mode to try again.', 'offline');
  }
  const apiKey = getGeminiApiKey();
  try {
    let text: string | undefined;
    if (apiKey) {
      const { GoogleGenAI } = await import('@google/genai');
      const client = new GoogleGenAI({ apiKey });
      const response = await client.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          ...(format === 'json' ? { responseMimeType: 'application/json' } : {}),
        },
      });
      text = response.text?.trim();
    } else {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, language, format }),
      });
      if (response.status === 503) throw new GeminiServiceError('Add a Gemini API key in AI Setup to use this feature.', 'unconfigured');
      if (!response.ok) {
        const statusError = new Error(`Gemini request failed (${response.status}).`) as Error & { status: number };
        statusError.status = response.status;
        throw statusError;
      }
      const data = await response.json() as { text?: string };
      text = data.text?.trim();
    }
    if (!text) throw new GeminiServiceError('Gemini returned an empty answer. Please try again.', 'invalid_response');
    let value: T;
    try {
      value = (format === 'json' ? JSON.parse(text) : text) as T;
    } catch {
      throw new GeminiServiceError('Gemini returned a response that could not be read. Please try again.', 'invalid_response');
    }
    storeCache(key, value);
    return { value, fromCache: false };
  } catch (error) {
    if (error instanceof GeminiServiceError) throw error;
    const message = error instanceof Error ? error.message : '';
    const status = Number((error as { status?: number } | null)?.status || 0);
    if (status === 401 || status === 403 || /api.?key|unauthorized|permission denied/i.test(message)) {
      throw new GeminiServiceError('Gemini rejected this API key. Check it in AI Setup.', 'unauthorized');
    }
    if (status === 429 || /quota|rate.?limit|too many requests/i.test(message)) {
      throw new GeminiServiceError('Gemini is busy or the key has reached its limit. Try again later.', 'rate_limited');
    }
    if ((typeof navigator !== 'undefined' && !navigator.onLine) || /network|fetch failed|failed to fetch/i.test(message)) {
      throw new GeminiServiceError('Gemini could not connect. Check your connection or use a saved answer.', 'network');
    }
    throw new GeminiServiceError('Gemini could not complete this request. Please try again.', 'request');
  }
}

export interface BookQuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

function recordValue(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function isQuiz(value: unknown, expectedCount = 2): value is BookQuizQuestion[] {
  return Array.isArray(value) && value.length === expectedCount && value.every(item => {
    const question = recordValue(item);
    return Boolean(
      question &&
      typeof question.question === 'string' &&
      Array.isArray(question.options) &&
      question.options.length >= 2 &&
      question.options.every(option => typeof option === 'string') &&
      Number.isInteger(question.answerIndex) &&
      Number(question.answerIndex) >= 0 &&
      Number(question.answerIndex) < question.options.length &&
      typeof question.explanation === 'string',
    );
  });
}

export interface BookPreview {
  summary: string;
  quiz: BookQuizQuestion[];
}

export async function explainSimply(content: string, language: 'en' | 'kn' | 'hi', grade = 3, offline = false) {
  return askGemini<string>({
    prompt: `Explain this lesson in exactly 3 short, child-friendly sentences for Class ${grade}. Use language ${language}.\nLesson:\n${content.slice(0, 8000)}`,
    language, offline,
  });
}

export async function generateQuiz(content: string, language: 'en' | 'kn' | 'hi', grade = 3, offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Create exactly 2 age-appropriate multiple-choice questions for Class ${grade}, in ${language}, using only these lesson facts. Return JSON array items with question, options (exactly 3 strings), answerIndex (0-2), and explanation. Content:\n${content.slice(0, 8000)}`,
    language, offline, format: 'json',
  });
  if (!isQuiz(result.value)) throw new GeminiServiceError('Gemini returned an invalid quiz. Please try again.', 'invalid_response');
  return { ...result, value: result.value.slice(0, 2) };
}

export async function askAiLibrarian(query: string, language: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `A primary learner searched for: "${query.slice(0, 200)}". In ${language}, return JSON with a one-sentence recommendation and 2-5 simple search keywords that can be used to find relevant books. Do not invent book titles or claim a book is in the catalog.`,
    language, offline, format: 'json',
  });
  const value = recordValue(result.value);
  if (!value || typeof value.recommendation !== 'string' || !Array.isArray(value.keywords) || !value.keywords.every(keyword => typeof keyword === 'string')) {
    throw new GeminiServiceError('Gemini returned an invalid library recommendation.', 'invalid_response');
  }
  return { ...result, value: { recommendation: value.recommendation, keywords: value.keywords } };
}

export async function getQuestionHint(question: string, language: 'en' | 'kn' | 'hi', grade = 3, offline = false) {
  return askGemini<string>({
    prompt: `Give a gentle 3-step hint, not the final answer, for this Class ${grade} learner question. Reply in ${language}. Question: ${question.slice(0, 1200)}`,
    language, offline,
  });
}

export interface LessonDraft {
  title: string;
  content: string;
  prompt: string;
  correctAnswer: string;
}

export async function draftLesson(subject: string, grade: number, language: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Draft a short primary lesson for Class ${grade}, subject ${subject}, in ${language}. Return JSON with title, content (under 30 KB, around 3 short paragraphs), prompt (one activity question), and correctAnswer. Use factual, child-safe examples and do not invent curriculum citations.`,
    language, offline, format: 'json',
  });
  const draft = recordValue(result.value);
  if (!draft || !['title', 'content', 'prompt', 'correctAnswer'].every(key => typeof draft[key] === 'string')) {
    throw new GeminiServiceError('Gemini returned an incomplete lesson draft.', 'invalid_response');
  }
  return { ...result, value: draft as unknown as LessonDraft };
}

export async function translateLessonDraft(draft: LessonDraft, targetLanguage: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Translate all four fields in this lesson draft into ${targetLanguage}. Preserve meaning, age level, and the short length. Return JSON with title, content, prompt, and correctAnswer. Draft: ${JSON.stringify(draft).slice(0, 6000)}`,
    language: targetLanguage, offline, format: 'json',
  });
  const translated = recordValue(result.value);
  if (!translated || !['title', 'content', 'prompt', 'correctAnswer'].every(key => typeof translated[key] === 'string')) {
    throw new GeminiServiceError('Gemini returned an incomplete translation.', 'invalid_response');
  }
  return { ...result, value: translated as unknown as LessonDraft };
}

export interface UploadReview {
  readingLevelFit: string;
  childSafety: string;
  improvementTip: string;
}

export async function reviewUpload(title: string, content: string, grade: number, language: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Review this proposed Class ${grade} primary-school lesson for ${language}. Return JSON with readingLevelFit (brief assessment), childSafety (brief assessment), and improvementTip (one actionable suggestion). Do not automatically approve it. Title: ${title.slice(0, 240)}. Content: ${content.slice(0, 5000)}`,
    language, offline, format: 'json',
  });
  const review = recordValue(result.value);
  if (!review || !['readingLevelFit', 'childSafety', 'improvementTip'].every(key => typeof review[key] === 'string')) {
    throw new GeminiServiceError('Gemini returned an incomplete content review.', 'invalid_response');
  }
  return { ...result, value: review as unknown as UploadReview };
}

export async function generateClusterBrief(metrics: string, language: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Using only these school-cluster learning metrics, provide exactly 3 practical recommendations for an Education Officer. Do not claim causal conclusions or invent missing data. Respond as a JSON string array in ${language}. Metrics: ${metrics.slice(0, 3000)}`,
    language, offline, format: 'json',
  });
  if (!Array.isArray(result.value) || !result.value.length || !result.value.every(item => typeof item === 'string')) {
    throw new GeminiServiceError('Gemini returned an invalid cluster brief.', 'invalid_response');
  }
  return { ...result, value: result.value as string[] };
}

export async function createBookPreview(book: LibraryBook, language: 'en' | 'kn' | 'hi', offline = false) {
  const result = await askGemini<unknown>({
    prompt: `Create a short primary reading preview and exactly 2 comprehension questions using only these catalog details. Do not invent plot details. Return JSON with summary, quiz array (question, options with 3 strings, answerIndex, explanation). Use language ${language}. Book: ${book.title}; author/source: ${book.author}; description: ${book.summary}; subject: ${book.subject}; class: ${book.grade || 'primary'}.`,
    language, offline, format: 'json',
  });
  const preview = recordValue(result.value);
  if (!preview || typeof preview.summary !== 'string' || !isQuiz(preview.quiz)) {
    throw new GeminiServiceError('Gemini returned an invalid book preview.', 'invalid_response');
  }
  return { ...result, value: { summary: preview.summary, quiz: preview.quiz.slice(0, 2) } as BookPreview };
}
