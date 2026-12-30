import { LessonItem } from '../types.ts';

export const MASTERY_STORAGE_KEY = 'vidyasetu_mastery_v1';

export interface TopicMasteryRecord {
  attempts: number;
  correct: number;
  misses: number;
  score: number; // 0-100
  lastPracticed: string;
}

export type MasteryMap = Record<string, TopicMasteryRecord>;

export function loadMastery(): MasteryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MASTERY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as MasteryMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveMastery(map: MasteryMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export function recordTopicAttempt(topicKey: string, isCorrect: boolean): MasteryMap {
  const map = loadMastery();
  const prev = map[topicKey] || {
    attempts: 0,
    correct: 0,
    misses: 0,
    score: 0,
    lastPracticed: '',
  };
  const attempts = prev.attempts + 1;
  const correct = prev.correct + (isCorrect ? 1 : 0);
  const misses = prev.misses + (isCorrect ? 0 : 1);
  const score = Math.round((correct / attempts) * 100);
  map[topicKey] = {
    attempts,
    correct,
    misses,
    score,
    lastPracticed: new Date().toISOString(),
  };
  saveMastery(map);
  return map;
}

export function getRecommendedLessons(
  lessons: LessonItem[],
  completedIds: string[],
  mastery: MasteryMap,
  limit = 3
): LessonItem[] {
  return [...lessons]
    .sort((a, b) => {
      const aDone = completedIds.includes(a.id) ? 1 : 0;
      const bDone = completedIds.includes(b.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;

      const aScore = mastery[`${a.grade}:${a.subject}`]?.score ?? 0;
      const bScore = mastery[`${b.grade}:${b.subject}`]?.score ?? 0;
      if (aScore !== bScore) return aScore - bScore;

      if (Boolean(a.isTeacherPick) !== Boolean(b.isTeacherPick)) {
        return a.isTeacherPick ? -1 : 1;
      }
      return a.sizeKb - b.sizeKb;
    })
    .slice(0, limit);
}
