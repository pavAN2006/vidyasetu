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
import { TRANSLATIONS } from '../i18n/translations.ts';

const STORAGE_KEY = 'vidyasetu_app_state_v1';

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
  | { type: 'TOGGLE_OFFLINE' }
  | { type: 'CLEAR_TOAST' }
  | { type: 'SET_ROLE'; payload: UserRole }
  | { type: 'SET_STUDENT_TAB'; payload: StudentTab }
  | { type: 'SET_SELECTED_CLASS'; payload: GradeLevel }
  | { type: 'SET_CONTINUE_STEP'; payload: number }
  | { type: 'TOGGLE_SAVE_OFFLINE'; payload: string }
  | { type: 'RECORD_LESSON_OPEN'; payload: { lesson: LessonItem; step?: number } }
  | { type: 'COMPLETE_LESSON_QUIZ'; payload: { lessonId: string; grade: GradeLevel } }
  | { type: 'COMPLETE_GAME_ROUND'; payload: { grade: GradeLevel } }
  | { type: 'ADD_QUESTION'; payload: { text: string; grade: GradeLevel; subjectLabel: string } }
  | { type: 'SUBMIT_TEACHER_UPLOAD'; payload: TeacherUploadInput }
  | { type: 'TOGGLE_TEACHER_PICK'; payload: string }
  | { type: 'MODERATE_UPLOAD'; payload: { uploadId: string; decision: 'approve' | 'reject' } }
  | { type: 'RESET_DEMO' };

function createInitialState(): VidyaSetuState {
  return {
    language: 'en',
    theme: 'light',
    isOffline: true,
    activeRole: 'student',
    activeStudentTab: 'learn',
    selectedClass: 'Class 2',
    stars: 12,
    streakDays: 3,
    continueStep: 2,
    continueLessonId: 'c2-mangoes',
    lessons: SEEDED_LESSONS,
    savedOfflineIds: SEEDED_SAVED_IDS,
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
    return {
      ...base,
      ...parsed,
      lessons: Array.isArray(parsed.lessons) && parsed.lessons.length > 0 ? parsed.lessons : base.lessons,
      savedOfflineIds: Array.isArray(parsed.savedOfflineIds)
        ? parsed.savedOfflineIds
        : base.savedOfflineIds,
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

    case 'CLEAR_TOAST':
      return { ...state, toastMessage: null };

    case 'TOGGLE_OFFLINE': {
      const nextOffline = !state.isOffline;
      if (nextOffline) {
        return { ...state, isOffline: true, toastMessage: null };
      }

      // Transitioning Offline -> Synced: flush all queued offline items
      let nextLessons = [...state.lessons];
      const nextUploads: UploadItem[] = state.uploads
        .map((u): UploadItem | null => {
          if (u.queuedAction === 'approve') {
            nextLessons = upsertApprovedLesson(nextLessons, u);
            return { ...u, status: 'approved', queuedAction: null };
          }
          if (u.queuedAction === 'reject') {
            return { ...u, status: 'rejected', queuedAction: null };
          }
          if (u.status === 'queued_offline') {
            return { ...u, status: 'pending_review' };
          }
          return u;
        })
        .filter((u): u is UploadItem => Boolean(u && u.status !== 'approved' && u.status !== 'rejected'));

      const nextQuestions = state.questions.map((q) =>
        q.status === 'queued' ? { ...q, status: 'waiting' as const } : q
      );

      const syncToast =
        TRANSLATIONS[state.language]?.header?.syncedToast || 'Synced with school server';

      return {
        ...state,
        isOffline: false,
        lessons: nextLessons,
        uploads: nextUploads,
        questions: nextQuestions,
        toastMessage: syncToast,
      };
    }

    case 'SET_ROLE':
      return { ...state, activeRole: action.payload };

    case 'SET_STUDENT_TAB':
      return { ...state, activeStudentTab: action.payload };

    case 'SET_SELECTED_CLASS':
      return { ...state, selectedClass: action.payload };

    case 'SET_CONTINUE_STEP':
      return { ...state, continueStep: Math.max(1, Math.min(4, action.payload)) };

    case 'TOGGLE_SAVE_OFFLINE': {
      const exists = state.savedOfflineIds.includes(action.payload);
      const savedOfflineIds = exists
        ? state.savedOfflineIds.filter((id) => id !== action.payload)
        : [...state.savedOfflineIds, action.payload];
      return { ...state, savedOfflineIds };
    }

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

    case 'ADD_QUESTION': {
      const clean = action.payload.text.trim();
      if (!clean) return state;
      const newQ: QuestionItem = {
        id: `qa-${Date.now()}`,
        question: clean,
        grade: action.payload.grade,
        subjectLabel: action.payload.subjectLabel,
        status: state.isOffline ? 'queued' : 'waiting',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return {
        ...state,
        questions: [...state.questions, newQ],
      };
    }

    case 'SUBMIT_TEACHER_UPLOAD': {
      const input = action.payload;
      const cleanTitle = input.title.trim() || 'Untitled lesson';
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
        lessonCode: 'NEW LESSON',
        slug: slugBase || uniqueId,
        title: cleanTitle,
        objective: input.prompt.trim() || 'Teacher created classroom activity.',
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
        visualType:
          input.activityType === 'counting'
            ? 'mangoes'
            : input.subject === 'EVS'
            ? 'plants'
            : 'book',
        visualItems:
          input.activityType === 'counting'
            ? [{ label: '1' }, { label: '2' }, { label: '3' }]
            : undefined,
        summaryText: `${input.prompt.trim()} (${answerClean})`,
        quiz: [
          {
            id: `${uniqueId}-q1`,
            prompt: input.prompt.trim() || 'Check your understanding',
            options: distractors,
            correctAnswer: answerClean,
            explanation: `Correct! ${answerClean} is right.`,
          },
          {
            id: `${uniqueId}-q2`,
            prompt: `Review: What is the key answer for "${cleanTitle}"?`,
            options: distractors,
            correctAnswer: answerClean,
            explanation: `Great job! ${answerClean} completes this lesson.`,
          },
        ],
        completionRewardText: '2 of 2 complete. Teacher lesson finished!',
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
        status: state.isOffline ? 'queued_offline' : 'pending_review',
        isTeacherPick: false,
        queuedAction: null,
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

      if (state.isOffline) {
        return {
          ...state,
          uploads: state.uploads.map((u) =>
            u.id === uploadId ? { ...u, queuedAction: decision } : u
          ),
        };
      }

      // Synced mode: apply immediately
      const uploads = state.uploads.filter((u) => u.id !== uploadId);
      const lessons =
        decision === 'approve'
          ? upsertApprovedLesson(state.lessons, target)
          : state.lessons;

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
  toggleOffline: () => void;
  clearToast: () => void;
  setRole: (role: UserRole) => void;
  setStudentTab: (tab: StudentTab) => void;
  setSelectedClass: (grade: GradeLevel) => void;
  setContinueStep: (step: number) => void;
  toggleSaveOffline: (lessonId: string) => void;
  recordLessonOpen: (lesson: LessonItem, step?: number) => void;
  completeLessonQuiz: (lessonId: string, grade: GradeLevel) => void;
  completeGameRound: (grade: GradeLevel) => void;
  addQuestion: (text: string, grade: GradeLevel, subjectLabel: string) => void;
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
      dispatch({ type: 'CLEAR_TOAST' });
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [state.toastMessage]);

  const value: VidyaSetuContextValue = {
    state,
    setLanguage: (payload) => dispatch({ type: 'SET_LANGUAGE', payload }),
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    toggleOffline: () => dispatch({ type: 'TOGGLE_OFFLINE' }),
    clearToast: () => dispatch({ type: 'CLEAR_TOAST' }),
    setRole: (payload) => dispatch({ type: 'SET_ROLE', payload }),
    setStudentTab: (payload) => dispatch({ type: 'SET_STUDENT_TAB', payload }),
    setSelectedClass: (payload) => dispatch({ type: 'SET_SELECTED_CLASS', payload }),
    setContinueStep: (payload) => dispatch({ type: 'SET_CONTINUE_STEP', payload }),
    toggleSaveOffline: (payload) => dispatch({ type: 'TOGGLE_SAVE_OFFLINE', payload }),
    recordLessonOpen: (lesson, step) =>
      dispatch({ type: 'RECORD_LESSON_OPEN', payload: { lesson, step } }),
    completeLessonQuiz: (lessonId, grade) =>
      dispatch({ type: 'COMPLETE_LESSON_QUIZ', payload: { lessonId, grade } }),
    completeGameRound: (grade) => dispatch({ type: 'COMPLETE_GAME_ROUND', payload: { grade } }),
    addQuestion: (text, grade, subjectLabel) =>
      dispatch({ type: 'ADD_QUESTION', payload: { text, grade, subjectLabel } }),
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
