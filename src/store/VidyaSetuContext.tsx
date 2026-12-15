import React, { createContext, useContext, useEffect, useState } from 'react';
import type { LibraryBookmark } from '../data/libraryCatalog.ts';

export type AppLanguage = 'en' | 'kn' | 'hi';
export type AppRole = 'student' | 'teacher' | 'school_admin' | 'education_officer';
export type AppSubject = 'Mathematics' | 'EVS' | 'English' | 'Kannada' | 'Hindi';
export type ActivityType = 'Match' | 'Math Lab' | 'Story';

export interface Lesson {
  id: number;
  title: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
  grade: number;
  subject: AppSubject;
  language: AppLanguage | 'bilingual';
  type: ActivityType;
  sizeKb: number;
  status: 'pending' | 'approved';
  teacherPick?: boolean;
  teacherCreated?: boolean;
  content: Record<AppLanguage, string[]>;
  quiz: { question: Record<AppLanguage, string>; options: Record<AppLanguage, string[]>; correct: number }[];
}

export interface PendingUpload {
  id: number;
  title: string;
  grade: number;
  subject: AppSubject;
  language: AppLanguage | 'bilingual';
  type: ActivityType;
  content: string;
  prompt?: string;
  correctAnswer?: string;
  sizeKb: number;
  status: 'pending' | 'approved' | 'queued_offline' | 'pending_review' | 'approval_queued' | 'rejection_queued' | 'rejected';
  author: string;
  createdAt: string;
  attachment?: { name: string; size: number; type: string };
}

export interface ClassroomQuestion {
  id: number;
  text: string;
  status: 'answered' | 'waiting' | 'queued';
  reply?: string;
  aiHint?: string;
}

export interface VidyaSetuState {
  language: AppLanguage;
  theme: 'light' | 'dark';
  role: AppRole;
  activeStudentTab: 'learn' | 'library' | 'activities' | 'vault' | 'qa';
  isOffline: boolean;
  stars: number;
  streak: number;
  saved: number[];
  libraryBookmarks: LibraryBookmark[];
  scores: Record<number, number>;
  readerProgress: Record<number, number>;
  lessonViews: Record<number, number>;
  languageViews: Record<AppLanguage, number>;
  activityCompletions: Record<number, number>;
  lessons: Lesson[];
  uploads: PendingUpload[];
  teacherPicks: number[];
  verifiedTeachers: string[];
  questions: ClassroomQuestion[];
}

const STORAGE_KEY = 'vidyasetu_app_state_v1';
const defaults: VidyaSetuState = {
  language: 'en', theme: 'light', role: 'student', activeStudentTab: 'learn', isOffline: typeof navigator === 'undefined' ? true : !navigator.onLine,
  stars: 12, streak: 3, saved: [], libraryBookmarks: [], scores: {}, readerProgress: {}, lessonViews: {}, languageViews: { en: 0, kn: 0, hi: 0 }, activityCompletions: {}, lessons: [], uploads: [],
  teacherPicks: [], verifiedTeachers: [],
  questions: [
    { id: 1, text: 'How do I remember the 5 times table?', status: 'answered', reply: 'Try counting in groups of five: 5, 10, 15, 20. Use your fingers to help!' },
    { id: 2, text: 'Why do plants need sunlight?', status: 'waiting' },
  ],
};

const StoreContext = createContext<{
  state: VidyaSetuState;
  setState: React.Dispatch<React.SetStateAction<VidyaSetuState>>;
} | null>(null);

function validLibraryBookmarks(value: unknown): LibraryBookmark[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is LibraryBookmark =>
    Boolean(
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.author === 'string' &&
      typeof item.summary === 'string' &&
      typeof item.source === 'string' &&
      typeof item.category === 'string' &&
      typeof item.access === 'string' &&
      typeof item.language === 'string' &&
      typeof item.savedAt === 'string' &&
      typeof item.notes === 'string',
    ),
  );
}

export function VidyaSetuProvider({ children, initialLessons }: { children: React.ReactNode; initialLessons: Lesson[] }) {
  const [state, setState] = useState<VidyaSetuState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<VidyaSetuState>;
        return {
          ...defaults,
          ...parsed,
          saved: parsed.saved || defaults.saved,
          libraryBookmarks: validLibraryBookmarks(parsed.libraryBookmarks),
          scores: { ...defaults.scores, ...parsed.scores },
          readerProgress: { ...defaults.readerProgress, ...parsed.readerProgress },
          lessonViews: { ...defaults.lessonViews, ...parsed.lessonViews },
          languageViews: { ...defaults.languageViews, ...parsed.languageViews },
          activityCompletions: { ...defaults.activityCompletions, ...parsed.activityCompletions },
          lessons: parsed.lessons?.length ? parsed.lessons : initialLessons,
          uploads: parsed.uploads || defaults.uploads,
          teacherPicks: parsed.teacherPicks || defaults.teacherPicks,
          verifiedTeachers: parsed.verifiedTeachers || defaults.verifiedTeachers,
          questions: parsed.questions || defaults.questions,
        };
      }
    } catch { /* Start with seeded demo data when stored data is unreadable. */ }
    return { ...defaults, lessons: initialLessons };
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { console.error('Unable to persist VidyaSetu data locally.', error); }
  }, [state]);

  return <StoreContext.Provider value={{ state, setState }}>{children}</StoreContext.Provider>;
}

export function useVidyaSetu() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useVidyaSetu must be used inside VidyaSetuProvider');
  return value;
}

export function resetVidyaSetuState(initialLessons: Lesson[]) {
  const initial: VidyaSetuState = { ...defaults, lessons: initialLessons };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(initial)); }
  catch (error) { console.error('Unable to reset VidyaSetu data locally.', error); }
  return initial;
}
