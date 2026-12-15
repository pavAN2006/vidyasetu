import { useCallback, useEffect, useState } from 'react';
import {
  AdminPendingUpload,
  ContentLanguage,
  GradeLevel,
  LessonItem,
  QaQuestion,
  StudentTab,
  SubjectType,
  UiLanguage,
  UserRole,
  VidyaSetuState,
} from '../types.ts';
import {
  SEEDED_ADMIN_PENDING,
  SEEDED_LESSONS,
  SEEDED_QA,
  SEEDED_SAVED_IDS,
} from '../data/curriculum.ts';

const STORAGE_KEY = 'vidyasetu_primary_v2_state';

function createInitialState(): VidyaSetuState {
  return {
    uiLanguage: 'en',
    themeMode: 'light',
    isOffline: true,
    activeRole: 'student',
    studentTab: 'learn',
    selectedClass: 'Class 2',
    stars: 12,
    streakDays: 3,
    continueStep: 2,
    continueLessonId: 'c2-mangoes',
    lessons: SEEDED_LESSONS,
    savedLessonIds: SEEDED_SAVED_IDS,
    completedLessonIds: [],
    qaQuestions: SEEDED_QA,
    pendingUploads: SEEDED_ADMIN_PENDING,
    completedGames: [],
  };
}

function loadStateFromStorage(): VidyaSetuState {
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
      savedLessonIds: Array.isArray(parsed.savedLessonIds) ? parsed.savedLessonIds : base.savedLessonIds,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : base.completedLessonIds,
      qaQuestions: Array.isArray(parsed.qaQuestions) ? parsed.qaQuestions : base.qaQuestions,
      pendingUploads: Array.isArray(parsed.pendingUploads) ? parsed.pendingUploads : base.pendingUploads,
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : base.completedGames,
    };
  } catch {
    return createInitialState();
  }
}

function applyApprovedUpload(lessons: LessonItem[], upload: AdminPendingUpload): LessonItem[] {
  const nextLesson: LessonItem = {
    ...upload.lessonData,
    isTeacherPick: upload.isTeacherPick,
  };
  const existingIndex = lessons.findIndex((l) => l.id === nextLesson.id);
  if (existingIndex >= 0) {
    const updated = [...lessons];
    updated[existingIndex] = nextLesson;
    return updated;
  }
  return [nextLesson, ...lessons];
}

export interface NewTeacherUploadInput {
  grade: GradeLevel;
  subject: SubjectType;
  title: string;
  language: ContentLanguage;
  fileName: string;
  sizeKb: number;
  activityType: 'counting' | 'match' | 'reading';
  prompt: string;
  correctAnswer: string;
}

export function useVidyaSetuStore() {
  const [state, setState] = useState<VidyaSetuState>(loadStateFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota exceeded on constrained devices
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.themeMode]);

  const setUiLanguage = useCallback((uiLanguage: UiLanguage) => {
    setState((prev) => ({ ...prev, uiLanguage }));
  }, []);

  const toggleThemeMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const toggleNetworkMode = useCallback(() => {
    setState((prev) => {
      const nextOffline = !prev.isOffline;
      if (!nextOffline) {
        // Sync queued Q&A questions and queued admin decisions when moving to Synced
        let updatedLessons = [...prev.lessons];
        const remainingPending: AdminPendingUpload[] = [];
        for (const item of prev.pendingUploads) {
          if (item.queuedAction === 'approve') {
            updatedLessons = applyApprovedUpload(updatedLessons, item);
          } else if (item.queuedAction === 'reject') {
            // Rejected item removed upon sync
          } else {
            remainingPending.push(item);
          }
        }
        const syncedQuestions = prev.qaQuestions.map((q) =>
          q.status === 'queued' ? { ...q, status: 'waiting' as const } : q
        );
        return {
          ...prev,
          isOffline: false,
          lessons: updatedLessons,
          pendingUploads: remainingPending,
          qaQuestions: syncedQuestions,
        };
      }
      return { ...prev, isOffline: true };
    });
  }, []);

  const setActiveRole = useCallback((activeRole: UserRole) => {
    setState((prev) => ({ ...prev, activeRole }));
  }, []);

  const setStudentTab = useCallback((studentTab: StudentTab) => {
    setState((prev) => ({ ...prev, studentTab }));
  }, []);

  const setSelectedClass = useCallback((selectedClass: GradeLevel) => {
    setState((prev) => ({ ...prev, selectedClass }));
  }, []);

  const toggleSaveOffline = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.savedLessonIds.includes(lessonId);
      const savedLessonIds = exists
        ? prev.savedLessonIds.filter((id) => id !== lessonId)
        : [...prev.savedLessonIds, lessonId];
      return { ...prev, savedLessonIds };
    });
  }, []);

  const markLessonCompleted = useCallback((lessonId: string) => {
    setState((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId];
      const stars = alreadyDone ? prev.stars : prev.stars + 1;
      const continueStep =
        lessonId === prev.continueLessonId ? 4 : prev.continueStep;
      return {
        ...prev,
        completedLessonIds,
        stars,
        continueStep,
      };
    });
  }, []);

  const awardStar = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
  }, []);

  const addQaQuestion = useCallback(
    (questionText: string, grade: GradeLevel, subjectLabel: string) => {
      const clean = questionText.trim();
      if (!clean) return;
      setState((prev) => {
        const nextQuestion: QaQuestion = {
          id: `qa-${Date.now()}`,
          question: clean,
          grade,
          subjectLabel,
          status: prev.isOffline ? 'queued' : 'waiting',
          createdAt: new Date().toISOString().slice(0, 10),
        };
        return {
          ...prev,
          qaQuestions: [...prev.qaQuestions, nextQuestion],
        };
      });
    },
    []
  );

  const submitTeacherUpload = useCallback((input: NewTeacherUploadInput) => {
    const cleanTitle = input.title.trim() || 'Untitled lesson';
    const slugBase = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const uniqueId = `teacher-${Date.now()}`;
    const lessonObj: LessonItem = {
      id: uniqueId,
      lessonCode: 'NEW LESSON',
      slug: slugBase || uniqueId,
      title: cleanTitle,
      objective: input.prompt.trim() || 'Teacher created classroom activity.',
      grade: input.grade,
      subject: input.subject,
      language: input.language,
      sizeKb: Math.max(12, Math.min(input.sizeKb, 4999)),
      authorName: 'Teacher Upload',
      isTeacherPick: false,
      sectionHeading: cleanTitle,
      bodyText:
        input.prompt.trim() ||
        'Read the prompt carefully and discuss the answer with your classmates.',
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
      summaryText: `Correct answer: ${input.correctAnswer.trim() || 'Reviewed in class'}`,
      quiz: [
        {
          id: `${uniqueId}-q1`,
          prompt: input.prompt.trim() || 'Check your understanding',
          options: [
            input.correctAnswer.trim() || 'Answer A',
            'Option B',
            'Option C',
          ],
          correctAnswer: input.correctAnswer.trim() || 'Answer A',
          explanation: `Correct! ${input.correctAnswer.trim() || 'Answer A'} is right.`,
        },
      ],
      completionRewardText: '1 of 1 complete. Great effort!',
    };

    setState((prev) => {
      const pendingEntry: AdminPendingUpload = {
        id: `pending-${uniqueId}`,
        title: cleanTitle,
        grade: input.grade,
        subject: input.subject,
        language: input.language,
        authorName: 'Class Teacher',
        sizeKb: lessonObj.sizeKb,
        isTeacherPick: false,
        queuedAction: null,
        lessonData: lessonObj,
      };
      return {
        ...prev,
        pendingUploads: [pendingEntry, ...prev.pendingUploads],
      };
    });
  }, []);

  const togglePendingTeacherPick = useCallback((pendingId: string) => {
    setState((prev) => {
      const target = prev.pendingUploads.find((p) => p.id === pendingId);
      const nextPick = target ? !target.isTeacherPick : true;
      const pendingUploads = prev.pendingUploads.map((p) =>
        p.id === pendingId ? { ...p, isTeacherPick: nextPick } : p
      );
      const lessons = target
        ? prev.lessons.map((l) =>
            l.id === target.lessonData.id ? { ...l, isTeacherPick: nextPick } : l
          )
        : prev.lessons;
      return { ...prev, pendingUploads, lessons };
    });
  }, []);

  const moderatePendingUpload = useCallback(
    (pendingId: string, action: 'approve' | 'reject') => {
      setState((prev) => {
        const target = prev.pendingUploads.find((p) => p.id === pendingId);
        if (!target) return prev;

        if (prev.isOffline) {
          const pendingUploads = prev.pendingUploads.map((p) =>
            p.id === pendingId ? { ...p, queuedAction: action } : p
          );
          return { ...prev, pendingUploads };
        }

        // Synced mode: apply immediately
        const pendingUploads = prev.pendingUploads.filter((p) => p.id !== pendingId);
        const lessons =
          action === 'approve'
            ? applyApprovedUpload(prev.lessons, target)
            : prev.lessons;
        return { ...prev, pendingUploads, lessons };
      });
    },
    []
  );

  const resetDemo = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
  }, []);

  return {
    state,
    setUiLanguage,
    toggleThemeMode,
    toggleNetworkMode,
    setActiveRole,
    setStudentTab,
    setSelectedClass,
    toggleSaveOffline,
    markLessonCompleted,
    awardStar,
    addQaQuestion,
    submitTeacherUpload,
    togglePendingTeacherPick,
    moderatePendingUpload,
    resetDemo,
  };
}
