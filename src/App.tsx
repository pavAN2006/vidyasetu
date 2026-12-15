import React, { useMemo, useState } from 'react';
import {
  ActiveActivityGame,
  ContentLanguage,
  GradeLevel,
  LessonItem,
  StudentTab,
  SubjectType,
  UserRole,
} from './types.ts';
import { TRANSLATIONS } from './i18n/translations.ts';
import { useVidyaSetuStore } from './store/useVidyaSetuStore.ts';
import { AppShell } from './components/AppShell.tsx';
import { StudentHome } from './components/StudentHome.tsx';
import { LessonListView } from './components/LessonListView.tsx';
import { LessonReader } from './components/LessonReader.tsx';
import { ActivitiesView } from './components/ActivitiesView.tsx';
import { OfflineVaultView } from './components/OfflineVaultView.tsx';
import { ClassroomQaView } from './components/ClassroomQaView.tsx';
import { TeacherWorkspaceView } from './components/TeacherWorkspaceView.tsx';
import { SchoolAdminView } from './components/SchoolAdminView.tsx';
import { EducationOfficerView } from './components/EducationOfficerView.tsx';
import { QrNoticeboardView } from './components/QrNoticeboardView.tsx';

export default function App() {
  const {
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
  } = useVidyaSetuStore();

  const t = TRANSLATIONS[state.uiLanguage];

  // Navigation state within Student role & full-screen overlays
  const [showLessonList, setShowLessonList] = useState(false);
  const [listClassFilter, setListClassFilter] = useState<GradeLevel | 'ALL'>(state.selectedClass);
  const [listSubjectFilter, setListSubjectFilter] = useState<SubjectType | null>(null);
  const [langFilter, setLangFilter] = useState<ContentLanguage | 'all'>('all');
  const [smallestOnly, setSmallestOnly] = useState(false);

  const [activeActivityGame, setActiveActivityGame] = useState<ActiveActivityGame>('hub');
  const [readerLessonId, setReaderLessonId] = useState<string | null>(null);
  const [qrLessonId, setQrLessonId] = useState<string | null>(null);

  const readerLesson = useMemo(
    () => state.lessons.find((l) => l.id === readerLessonId) || null,
    [state.lessons, readerLessonId]
  );

  const qrLesson = useMemo(
    () => state.lessons.find((l) => l.id === qrLessonId) || null,
    [state.lessons, qrLessonId]
  );

  const savedLessons = useMemo(
    () =>
      state.savedLessonIds
        .map((id) => state.lessons.find((l) => l.id === id))
        .filter((l): l is LessonItem => Boolean(l)),
    [state.lessons, state.savedLessonIds]
  );

  const handleSelectRole = (role: UserRole) => {
    setReaderLessonId(null);
    setQrLessonId(null);
    setActiveRole(role);
  };

  const handleSelectStudentTab = (tab: StudentTab) => {
    setReaderLessonId(null);
    setQrLessonId(null);
    setStudentTab(tab);
    if (tab === 'learn') {
      setShowLessonList(false);
    } else if (tab === 'activities') {
      setActiveActivityGame('hub');
    }
  };

  const handleContinueLearning = () => {
    const targetId =
      state.uiLanguage === 'kn'
        ? 'c2-mangoes-kn'
        : state.uiLanguage === 'hi'
        ? 'c2-mangoes-hi'
        : 'c2-mangoes';
    const exists = state.lessons.some((l) => l.id === targetId);
    setReaderLessonId(exists ? targetId : state.lessons[0]?.id || null);
  };

  const handleSelectClassFromHome = (grade: GradeLevel) => {
    setSelectedClass(grade);
    setListClassFilter(grade);
    setListSubjectFilter(null);
    setShowLessonList(true);
  };

  const handleSelectSubjectFromHome = (subject: SubjectType) => {
    const hasMatchInCurrentClass = state.lessons.some((lesson) => {
      if (lesson.grade !== state.selectedClass) return false;
      return (
        lesson.subject === subject ||
        (subject === 'English' && lesson.language === 'en') ||
        (subject === 'Kannada' && lesson.language === 'kn') ||
        (subject === 'Hindi' && lesson.language === 'hi')
      );
    });
    setListClassFilter(hasMatchInCurrentClass ? state.selectedClass : 'ALL');
    setListSubjectFilter(subject);
    setShowLessonList(true);
  };

  const isFullScreenMode = Boolean(readerLesson || qrLesson);

  return (
    <AppShell
      t={t}
      uiLanguage={state.uiLanguage}
      onSelectLanguage={setUiLanguage}
      themeMode={state.themeMode}
      onToggleTheme={toggleThemeMode}
      isOffline={state.isOffline}
      onToggleNetwork={toggleNetworkMode}
      activeRole={state.activeRole}
      onSelectRole={handleSelectRole}
      studentTab={state.studentTab}
      onSelectStudentTab={handleSelectStudentTab}
      hideSubHeaderAndNav={isFullScreenMode}
    >
      {/* SCREEN 10: PRINTABLE QR NOTICEBOARD CARD */}
      {qrLesson ? (
        <QrNoticeboardView
          t={t}
          lesson={qrLesson}
          onBackToLesson={() => {
            setReaderLessonId(qrLesson.id);
            setQrLessonId(null);
          }}
        />
      ) : readerLesson ? (
        /* SCREEN 3: IN-BROWSER LESSON READER & SELF-CHECK QUIZ */
        <LessonReader
          t={t}
          uiLanguage={state.uiLanguage}
          lesson={readerLesson}
          isSaved={state.savedLessonIds.includes(readerLesson.id)}
          onToggleSave={toggleSaveOffline}
          onClose={() => setReaderLessonId(null)}
          onOpenQr={(lesson) => setQrLessonId(lesson.id)}
          onCompleteQuiz={markLessonCompleted}
          onBackToLearn={() => {
            setReaderLessonId(null);
            setStudentTab('learn');
            setShowLessonList(false);
          }}
        />
      ) : state.activeRole === 'teacher' ? (
        /* SCREEN 7: TEACHER WORKSPACE */
        <TeacherWorkspaceView
          t={t}
          isOffline={state.isOffline}
          onSubmitUpload={submitTeacherUpload}
        />
      ) : state.activeRole === 'school_admin' ? (
        /* SCREEN 8: SCHOOL ADMIN MODERATION QUEUE */
        <SchoolAdminView
          t={t}
          pendingUploads={state.pendingUploads}
          onToggleTeacherPick={togglePendingTeacherPick}
          onModerate={moderatePendingUpload}
        />
      ) : state.activeRole === 'education_officer' ? (
        /* SCREEN 9: EDUCATION OFFICER CLUSTER VIEW */
        <EducationOfficerView t={t} />
      ) : state.studentTab === 'activities' ? (
        /* SCREEN 4: ACTIVITIES HUB & BOTH INTERACTIVE GAMES */
        <ActivitiesView
          t={t}
          uiLanguage={state.uiLanguage}
          selectedClass={state.selectedClass}
          activeGame={activeActivityGame}
          onSelectGame={setActiveActivityGame}
          onAwardStar={awardStar}
        />
      ) : state.studentTab === 'vault' ? (
        /* SCREEN 5: OFFLINE VAULT */
        <OfflineVaultView
          t={t}
          savedLessons={savedLessons}
          onOpenLesson={(lesson) => setReaderLessonId(lesson.id)}
          onRemoveSaved={toggleSaveOffline}
        />
      ) : state.studentTab === 'qa' ? (
        /* SCREEN 6: CLASSROOM Q&A */
        <ClassroomQaView
          t={t}
          isOffline={state.isOffline}
          selectedClass={state.selectedClass}
          questions={state.qaQuestions}
          onAddQuestion={addQaQuestion}
        />
      ) : showLessonList ? (
        /* SCREEN 2: LESSON LIST VIEW */
        <LessonListView
          t={t}
          lessons={state.lessons}
          selectedClass={listClassFilter}
          selectedSubject={listSubjectFilter}
          selectedLangFilter={langFilter}
          smallestOnly={smallestOnly}
          onSelectClass={(grade) => {
            setListClassFilter(grade);
            if (grade !== 'ALL') setSelectedClass(grade);
          }}
          onClearSubject={() => setListSubjectFilter(null)}
          onSelectLangFilter={setLangFilter}
          onToggleSmallest={() => setSmallestOnly((prev) => !prev)}
          onBackToLearn={() => setShowLessonList(false)}
          onOpenLesson={(lesson) => setReaderLessonId(lesson.id)}
        />
      ) : (
        /* SCREEN 1: STUDENT HOME */
        <StudentHome
          t={t}
          uiLanguage={state.uiLanguage}
          stars={state.stars}
          streakDays={state.streakDays}
          continueStep={state.continueStep}
          selectedClass={state.selectedClass}
          selectedLangFilter={langFilter}
          smallestOnly={smallestOnly}
          onContinueLearning={handleContinueLearning}
          onSelectClass={handleSelectClassFromHome}
          onSelectSubject={handleSelectSubjectFromHome}
          onSelectLangFilter={setLangFilter}
          onToggleSmallest={() => setSmallestOnly((prev) => !prev)}
        />
      )}
    </AppShell>
  );
}
