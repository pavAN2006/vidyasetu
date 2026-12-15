import { INITIAL_TEACHERS } from './curriculum.ts';
import { PrimaryStore } from './types.ts';

export const STORE_KEY = 'vidyasetu_primary_v2';

export function getDefaultStore(): PrimaryStore {
  return {
    language: 'en',
    theme: 'light',
    role: 'student',
    stars: 6,
    streak: 3,
    savedIds: [1, 2],
    completedMatchDecks: [],
    solvedMathIds: [],
    scores: {},
    uploads: [],
    teacherPickOverrides: {},
    teachers: INITIAL_TEACHERS,
  };
}

export function loadPrimaryStore(): PrimaryStore {
  const fallback = getDefaultStore();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PrimaryStore>;
    return {
      ...fallback,
      ...parsed,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : fallback.savedIds,
      completedMatchDecks: Array.isArray(parsed.completedMatchDecks)
        ? parsed.completedMatchDecks
        : fallback.completedMatchDecks,
      solvedMathIds: Array.isArray(parsed.solvedMathIds)
        ? parsed.solvedMathIds
        : fallback.solvedMathIds,
      scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {},
      uploads: Array.isArray(parsed.uploads) ? parsed.uploads : [],
      teacherPickOverrides:
        parsed.teacherPickOverrides && typeof parsed.teacherPickOverrides === 'object'
          ? parsed.teacherPickOverrides
          : {},
      teachers: Array.isArray(parsed.teachers) && parsed.teachers.length > 0 ? parsed.teachers : INITIAL_TEACHERS,
    };
  } catch {
    return fallback;
  }
}

export function persistPrimaryStore(store: PrimaryStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // Graceful no-op if device storage is full
  }
}
