import React, { createContext, useContext, useEffect, useReducer } from 'react';
import {
  ContentLanguage,
  GradeLevel,
  LessonItem,
  QuestionItem,
  StudentTab,
  SubjectType,
  UiLanguage,
  UploadItem,
  UserRole,
  VidyaSetuState,
} from '../types.ts';
import {
  SEEDED_ANALYTICS,
  SEEDED_LESSONS,
  SEEDED_QA,
  SEEDED_SAVED_IDS,
  SEEDED_UPLOADS,
} from '../data/curriculum.ts';

const STORAGE_KEY = 'vidyasetu_app_state_v2';

export interface TeacherUploadInput {
  grade: GradeLevel;
  subject: SubjectType;
  title: string;
  language: ContentLanguage;
  fileName: string;
  sizeKb: number;
  activityType: 'counting' | 'match' | 'reading';
  prompt: string;
  lessonText: string;
  correctAnswer: string;
}

type VidyaSetuAction =
  | { type: 'SET_LANGUAGE'; payload: UiLanguage }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_TOAST'; payload: string | null }
  | { type: 'SET_ROLE'; payload: UserRole }
  | { type: 'SET_STUDENT_TAB'; payload: StudentTab }
  | { type: 'SET_SELECTED_CLASS'; payload: GradeLevel }
  | { type: 'SET_CONTINUE_STEP'; payload: number }
  | { type: 'SET_BOOKMARKS'; payload: string[] }
  | { type: 'TOGGLE_BOOKMARK'; payload: string }
  | { type: 'SET_QUESTIONS'; payload: QuestionItem[] }
  | { type: 'RECORD_LESSON_OPEN'; payload: { lesson: LessonItem; step?: number } }
  | { type: 'COMPLETE_LESSON_QUIZ'; payload: { lessonId: string; grade: GradeLevel } }
  | { type: 'COMPLETE_GAME_ROUND'; payload: { grade: GradeLevel } }
  | { type: 'ADD_QUESTION'; payload: QuestionItem }
  | { type: 'ANSWER_QUESTION'; payload: { id: string; answerText: string } }
  | { type: 'MERGE_REMOTE_LESSONS'; payload: LessonItem[] }
  | { type: 'SUBMIT_TEACHER_UPLOAD'; payload: TeacherUploadInput }
  | { type: 'TOGGLE_TEACHER_PICK'; payload: string }
  | { type: 'MODERATE_UPLOAD'; payload: { uploadId: string; decision: 'approve' | 'reject' } }
  | { type: 'RESET_DEMO' };

function createInitialState(): VidyaSetuState {
  return {
    language: 'en',
    theme: 'light',
    activeRole: 'student',
    activeStudentTab: 'learn',
    selectedClass: 'Class 2',
    stars: 12,
    streakDays: 3,
    continueStep: 2,
    continueLessonId: 'c2-mangoes',
    lessons: SEEDED_LESSONS,
    bookmarkIds: SEEDED_SAVED_IDS,
    completedLessonIds: [],
    questions: SEEDED_QA,
    uploads: SEEDED_UPLOADS,
    analytics: SEEDED_ANALYTICS,
    toastMessage: null,
  };
}

function loadInitialState(): VidyaSetuState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<VidyaSetuState>;
    const base = createInitialState();
    const seededMap = new Map(base.lessons.map((l) => [l.id, l]));
    const customLessons = Array.isArray(parsed.lessons)
      ? parsed.lessons.filter((l) => !seededMap.has(l.id))
      : [];
    return {
      ...base,
      ...parsed,
      lessons: [...customLessons, ...base.lessons],
      bookmarkIds: Array.isArray(parsed.bookmarkIds) ? parsed.bookmarkIds : base.bookmarkIds,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : base.completedLessonIds,
      questions: Array.isArray(parsed.questions) ? parsed.questions : base.questions,
      uploads: Array.isArray(parsed.uploads) ? parsed.uploads : base.uploads,
      analytics: parsed.analytics?.classStats ? parsed.analytics : base.analytics,
      toastMessage: null,
    };
  } catch {
    return createInitialState();
  }
}

function upsertApprovedLesson(lessons: LessonItem[], upload: UploadItem): LessonItem[] {
  const nextLesson: LessonItem = {
    ...upload.lessonData,
    isTeacherPick: upload.isTeacherPick,
  };
  const existingIdx = lessons.findIndex((l) => l.id === nextLesson.id);
  if (existingIdx >= 0) {
    const copy = [...lessons];
    copy[existingIdx] = nextLesson;
    return copy;
  }
  return [nextLesson, ...lessons];
}

function vidyaSetuReducer(state: VidyaSetuState, action: VidyaSetuAction): VidyaSetuState {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

    case 'SET_TOAST':
      return { ...state, toastMessage: action.payload };

    case 'SET_ROLE':
      return { ...state, activeRole: action.payload };

    case 'SET_STUDENT_TAB':
      return { ...state, activeStudentTab: action.payload };

    case 'SET_SELECTED_CLASS':
      return { ...state, selectedClass: action.payload };

    case 'SET_CONTINUE_STEP':
      return { ...state, continueStep: Math.max(1, Math.min(4, action.payload)) };

    case 'SET_BOOKMARKS':
      return { ...state, bookmarkIds: action.payload };

    case 'TOGGLE_BOOKMARK': {
      const exists = state.bookmarkIds.includes(action.payload);
      const bookmarkIds = exists
        ? state.bookmarkIds.filter((id) => id !== action.payload)
        : [...state.bookmarkIds, action.payload];
      return { ...state, bookmarkIds };
    }

    case 'SET_QUESTIONS':
      return { ...state, questions: action.payload };

    case 'RECORD_LESSON_OPEN': {
      const { lesson, step } = action.payload;
      const gradeStat = state.analytics.classStats[lesson.grade];
      const nextStep =
        typeof step === 'number'
          ? Math.max(1, Math.min(4, step))
          : lesson.id === state.continueLessonId
          ? Math.max(state.continueStep, 2)
          : state.continueStep;

      return {
        ...state,
        continueStep: nextStep,
        analytics: {
          ...state.analytics,
          classStats: {
            ...state.analytics.classStats,
            [lesson.grade]: {
              ...gradeStat,
              started: gradeStat.started + 1,
            },
          },
          languageOpens: {
            ...state.analytics.languageOpens,
            [lesson.language]: state.analytics.languageOpens[lesson.language] + 1,
          },
        },
      };
    }

    case 'COMPLETE_LESSON_QUIZ': {
      const { lessonId, grade } = action.payload;
      const alreadyDone = state.completedLessonIds.includes(lessonId);
      const completedLessonIds = alreadyDone
        ? state.completedLessonIds
        : [...state.completedLessonIds, lessonId];
      const gradeStat = state.analytics.classStats[grade];

      return {
        ...state,
        completedLessonIds,
        stars: state.stars + 1,
        continueStep:
          lessonId === state.continueLessonId || lessonId.startsWith('c2-mangoes')
            ? 4
            : state.continueStep,
        analytics: {
          ...state.analytics,
          classStats: {
            ...state.analytics.classStats,
            [grade]: {
              started: Math.max(gradeStat.started, gradeStat.completed + 1),
              completed: gradeStat.completed + 1,
            },
          },
        },
      };
    }

    case 'COMPLETE_GAME_ROUND': {
      const { grade } = action.payload;
      const gradeStat = state.analytics.classStats[grade];
      return {
        ...state,
        stars: state.stars + 1,
        analytics: {
          ...state.analytics,
          classStats: {
            ...state.analytics.classStats,
            [grade]: {
              started: Math.max(gradeStat.started, gradeStat.completed + 1),
              completed: gradeStat.completed + 1,
            },
          },
        },
      };
    }

    case 'ADD_QUESTION':
      return {
        ...state,
        questions: [action.payload, ...state.questions.filter((q) => q.id !== action.payload.id)],
      };

    case 'ANSWER_QUESTION': {
      const clean = action.payload.answerText.trim();
      if (!clean) return state;
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.payload.id
            ? { ...q, status: 'answered' as const, answerText: clean }
            : q
        ),
      };
    }

    case 'MERGE_REMOTE_LESSONS': {
      const next = [...state.lessons];
      for (const remote of action.payload) {
        const idx = next.findIndex((l) => l.id === remote.id);
        if (idx >= 0) next[idx] = remote;
        else next.unshift(remote);
      }
      return { ...state, lessons: next };
    }

    case 'SUBMIT_TEACHER_UPLOAD': {
      const input = action.payload;
      const cleanTitle = input.title.trim() || 'Untitled book';
      const slugBase = cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const uniqueId = `teacher-${Date.now()}`;
      const answerClean = input.correctAnswer.trim() || 'Answer A';
      const distractors =
        answerClean === '3'
          ? ['2', '3', '4']
          : answerClean === '4'
          ? ['3', '4', '5']
          : [answerClean, 'Option B', 'Option C'];

      const lessonObj: LessonItem = {
        id: uniqueId,
        lessonCode: 'NEW BOOK',
        slug: slugBase || uniqueId,
        title: cleanTitle,
        objective: input.prompt.trim() || 'Teacher published reading book.',
        grade: input.grade,
        subject: input.subject,
        language: input.language,
        sizeKb: Math.max(8, Math.min(input.sizeKb, 5119)),
        authorName: 'Class Teacher',
        isTeacherPick: false,
        sectionHeading: cleanTitle,
        bodyText:
          input.lessonText.trim() ||
          input.prompt.trim() ||
          'Read carefully and discuss with your classmates.',
        pages: [
          input.lessonText.trim() || input.prompt.trim() || cleanTitle,
          input.prompt.trim() || 'Review the main ideas with your classmates.',
          `Summary: ${cleanTitle}`,
          `Key takeaway: ${answerClean}`,
        ],
        visualType:
          input.activityType === 'counting'
            ? 'mangoes'
            : input.subject === 'EVS'
            ? 'plants'
            : 'book',
        summaryText: `${input.prompt.trim()} (${answerClean})`,
        quiz: [
          {
            id: `${uniqueId}-q1`,
            prompt: input.prompt.trim() || 'Check your understanding',
            options: distractors,
            correctAnswer: answerClean,
            explanation: `Correct! ${answerClean} is right.`,
          },
        ],
        completionRewardText: 'Teacher lesson finished!',
      };

      const uploadItem: UploadItem = {
        id: `upload-${uniqueId}`,
        title: cleanTitle,
        grade: input.grade,
        subject: input.subject,
        language: input.language,
        authorName: 'Class Teacher',
        fileName: input.fileName,
        sizeKb: lessonObj.sizeKb,
        activityType: input.activityType,
        prompt: input.prompt.trim(),
        lessonText: lessonObj.bodyText,
        correctAnswer: answerClean,
        status: 'pending_review',
        isTeacherPick: false,
        lessonData: lessonObj,
      };

      return {
        ...state,
        uploads: [uploadItem, ...state.uploads],
      };
    }

    case 'TOGGLE_TEACHER_PICK': {
      const target = state.uploads.find((u) => u.id === action.payload);
      const nextPick = target ? !target.isTeacherPick : true;
      const uploads = state.uploads.map((u) =>
        u.id === action.payload
          ? {
              ...u,
              isTeacherPick: nextPick,
              lessonData: { ...u.lessonData, isTeacherPick: nextPick },
            }
          : u
      );
      const lessons = target
        ? state.lessons.map((l) =>
            l.id === target.lessonData.id ? { ...l, isTeacherPick: nextPick } : l
          )
        : state.lessons;
      return { ...state, uploads, lessons };
    }

    case 'MODERATE_UPLOAD': {
      const { uploadId, decision } = action.payload;
      const target = state.uploads.find((u) => u.id === uploadId);
      if (!target) return state;

      const uploads = state.uploads.filter((u) => u.id !== uploadId);
      const lessons =
        decision === 'approve' ? upsertApprovedLesson(state.lessons, target) : state.lessons;

      return { ...state, uploads, lessons };
    }

    case 'RESET_DEMO': {
      const fresh = createInitialState();
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        } catch {
          // ignore
        }
      }
      return fresh;
    }

    default:
      return state;
  }
}

interface VidyaSetuContextValue {
  state: VidyaSetuState;
  setLanguage: (lang: UiLanguage) => void;
  toggleTheme: () => void;
  clearToast: () => void;
  setRole: (role: UserRole) => void;
  setStudentTab: (tab: StudentTab) => void;
  setSelectedClass: (grade: GradeLevel) => void;
  setContinueStep: (step: number) => void;
  toggleBookmark: (bookId: string, title?: string) => void;
  recordLessonOpen: (lesson: LessonItem, step?: number) => void;
  completeLessonQuiz: (lessonId: string, grade: GradeLevel) => void;
  completeGameRound: (grade: GradeLevel) => void;
  addQuestion: (text: string, grade: GradeLevel, subjectLabel: string) => void;
  answerQuestion: (id: string, answerText: string) => void;
  syncFromBackend: () => Promise<void>;
  submitTeacherUpload: (input: TeacherUploadInput) => void;
  toggleTeacherPick: (uploadId: string) => void;
  moderateUpload: (uploadId: string, decision: 'approve' | 'reject') => void;
  resetDemo: () => void;
}

const VidyaSetuContext = createContext<VidyaSetuContextValue | null>(null);

export const VidyaSetuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(vidyaSetuReducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  useEffect(() => {
    if (!state.toastMessage) return;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'SET_TOAST', payload: null });
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [state.toastMessage]);

  const syncFromBackend = async () => {
    try {
      const [libRes, bmRes, qaRes] = await Promise.all([
        fetch('/api/library'),
        fetch('/api/bookmarks'),
        fetch('/api/qa'),
      ]);

      if (libRes.ok) {
        const data = (await libRes.json()) as {
          lessons?: Array<{
            id: string;
            slug: string;
            title: string;
            category: string;
            grade: GradeLevel;
            subject: SubjectType;
            language: ContentLanguage;
            file_url: string | null;
            content_type: 'pdf' | 'text';
            size_kb: number;
            author_name: string;
            is_teacher_pick: number;
            description: string | null;
          }>;
        };
        const mapped: LessonItem[] = (data.lessons || []).map((row) => ({
          id: row.id,
          lessonCode: row.content_type === 'pdf' ? 'PDF' : 'BOOK',
          slug: row.slug,
          title: row.title,
          objective: row.description || `${row.category} · Uploaded by ${row.author_name}`,
          grade: row.grade,
          subject: row.subject,
          language: row.language,
          sizeKb: row.size_kb || 48,
          authorName: row.author_name || 'Class Teacher',
          isTeacherPick: Boolean(row.is_teacher_pick),
          sectionHeading: row.title,
          bodyText: row.description || 'Teacher published book.',
          pages: [row.description || 'Teacher published book.'],
          visualType: 'book',
          summaryText: row.description || row.title,
          quiz: [],
          completionRewardText: 'Great reading!',
          contentType: row.content_type,
          fileUrl: row.file_url || undefined,
        }));
        if (mapped.length > 0) {
          dispatch({ type: 'MERGE_REMOTE_LESSONS', payload: mapped });
        }
      }

      if (bmRes.ok) {
        const bmData = (await bmRes.json()) as {
          bookmarks?: Array<{ book_id: string }>;
        };
        if (Array.isArray(bmData.bookmarks)) {
          dispatch({
            type: 'SET_BOOKMARKS',
            payload: bmData.bookmarks.map((b) => b.book_id),
          });
        }
      }

      if (qaRes.ok) {
        const qaData = (await qaRes.json()) as {
          questions?: Array<{
            id: string;
            question: string;
            grade: GradeLevel;
            subject_label: string;
            status: 'answered' | 'waiting';
            answer_text: string | null;
            created_at: string;
          }>;
        };
        if (Array.isArray(qaData.questions) && qaData.questions.length > 0) {
          dispatch({
            type: 'SET_QUESTIONS',
            payload: qaData.questions.map((q) => ({
              id: q.id,
              question: q.question,
              grade: q.grade,
              subjectLabel: q.subject_label,
              status: q.status === 'answered' ? 'answered' : 'waiting',
              answerText: q.answer_text || undefined,
              createdAt: q.created_at,
            })),
          });
        }
      }
    } catch {
      // Backend optional in standalone frontend preview
    }
  };

  useEffect(() => {
    void syncFromBackend();
  }, []);

  const value: VidyaSetuContextValue = {
    state,
    setLanguage: (payload) => dispatch({ type: 'SET_LANGUAGE', payload }),
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    clearToast: () => dispatch({ type: 'SET_TOAST', payload: null }),
    setRole: (payload) => dispatch({ type: 'SET_ROLE', payload }),
    setStudentTab: (payload) => dispatch({ type: 'SET_STUDENT_TAB', payload }),
    setSelectedClass: (payload) => dispatch({ type: 'SET_SELECTED_CLASS', payload }),
    setContinueStep: (payload) => dispatch({ type: 'SET_CONTINUE_STEP', payload }),
    toggleBookmark: (bookId, title) => {
      const exists = state.bookmarkIds.includes(bookId);
      dispatch({ type: 'TOGGLE_BOOKMARK', payload: bookId });
      if (exists) {
        void fetch(`/api/bookmarks/${encodeURIComponent(bookId)}`, { method: 'DELETE' }).catch(
          () => undefined
        );
      } else {
        void fetch('/api/bookmarks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookId, title: title || bookId }),
        }).catch(() => undefined);
      }
    },
    recordLessonOpen: (lesson, step) =>
      dispatch({ type: 'RECORD_LESSON_OPEN', payload: { lesson, step } }),
    completeLessonQuiz: (lessonId, grade) => {
      void fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityType: 'quiz',
          itemId: lessonId,
          grade,
          language: state.language,
          starsEarned: 1,
        }),
      }).catch(() => undefined);
      dispatch({ type: 'COMPLETE_LESSON_QUIZ', payload: { lessonId, grade } });
    },
    completeGameRound: (grade) => {
      void fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityType: 'game_round',
          itemId: `game-${grade}`,
          grade,
          language: state.language,
          starsEarned: 1,
        }),
      }).catch(() => undefined);
      dispatch({ type: 'COMPLETE_GAME_ROUND', payload: { grade } });
    },
    addQuestion: (text, grade, subjectLabel) => {
      const clean = text.trim();
      if (!clean) return;
      const newQ: QuestionItem = {
        id: `qa-${Date.now()}`,
        question: clean,
        grade,
        subjectLabel,
        status: 'waiting',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      dispatch({ type: 'ADD_QUESTION', payload: newQ });
      void fetch('/api/qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: newQ.id, question: clean, grade, subjectLabel }),
      }).catch(() => undefined);
    },
    answerQuestion: (id, answerText) => {
      dispatch({ type: 'ANSWER_QUESTION', payload: { id, answerText } });
      void fetch(`/api/qa/${encodeURIComponent(id)}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answerText }),
      }).catch(() => undefined);
    },
    syncFromBackend,
    submitTeacherUpload: (payload) => dispatch({ type: 'SUBMIT_TEACHER_UPLOAD', payload }),
    toggleTeacherPick: (payload) => dispatch({ type: 'TOGGLE_TEACHER_PICK', payload }),
    moderateUpload: (uploadId, decision) =>
      dispatch({ type: 'MODERATE_UPLOAD', payload: { uploadId, decision } }),
    resetDemo: () => dispatch({ type: 'RESET_DEMO' }),
  };

  return <VidyaSetuContext.Provider value={value}>{children}</VidyaSetuContext.Provider>;
};

export function useVidyaSetu(): VidyaSetuContextValue {
  const ctx = useContext(VidyaSetuContext);
  if (!ctx) {
    throw new Error('useVidyaSetu must be used inside VidyaSetuProvider');
  }
  return ctx;
}
