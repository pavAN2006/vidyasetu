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
import { useVidyaSetu } from './store/VidyaSetuContext.tsx';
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
    setLanguage,
    toggleTheme,
    toggleOffline,
    setRole,
    setStudentTab,
    setSelectedClass,
    setContinueStep,
    toggleSaveOffline,
    recordLessonOpen,
    completeLessonQuiz,
    completeGameRound,
    addQuestion,
    submitTeacherUpload,
    toggleTeacherPick,
    moderateUpload,
    resetDemo,
  } = useVidyaSetu();

  const t = TRANSLATIONS[state.language];

  const [showLessonList, setShowLessonList] = useState(false);
  const [listClassFilter, setListClassFilter] = useState<GradeLevel | 'ALL'>(state.selectedClass);
  const [listSubjectFilter, setListSubjectFilter] = useState<SubjectType | null>(null);
  const [langFilter, setLangFilter] = useState<ContentLanguage | 'all'>('all');
  const [smallestOnly, setSmallestOnly] = useState(false);

  const [activeActivityGame, setActiveActivityGame] = useState<ActiveActivityGame>('hub');
  const [readerLessonId, setReaderLessonId] = useState<string | null>(null);
  const [readerInitialStep, setReaderInitialStep] = useState<number>(2);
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
      state.savedOfflineIds
        .map((id) => state.lessons.find((l) => l.id === id))
        .filter((l): l is LessonItem => Boolean(l)),
    [state.lessons, state.savedOfflineIds]
  );

  const handleClickHome = () => {
    setReaderLessonId(null);
    setQrLessonId(null);
    setShowLessonList(false);
    setActiveActivityGame('hub');
    setRole('student');
    setStudentTab('learn');
  };

  const handleSelectRole = (role: UserRole) => {
    setReaderLessonId(null);
    setQrLessonId(null);
    setRole(role);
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

  const handleOpenLesson = (lesson: LessonItem, step?: number) => {
    recordLessonOpen(lesson, step);
    setReaderInitialStep(step ?? 2);
    setReaderLessonId(lesson.id);
  };

  const handleContinueLearning = (step?: number) => {
    const targetId =
      state.language === 'kn'
        ? 'c2-mangoes-kn'
        : state.language === 'hi'
        ? 'c2-mangoes-hi'
        : 'c2-mangoes';
    const target =
      state.lessons.find((l) => l.id === targetId) || state.lessons[0] || null;
    if (target) {
      handleOpenLesson(target, step ?? state.continueStep);
    }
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
        (subject === 'Kannada' && lesson.language === 'kn') ||
        (subject === 'Hindi' && lesson.language === 'hi')
      );
    });
    setListClassFilter(hasMatchInCurrentClass ? state.selectedClass : 'ALL');
    setListSubjectFilter(subject);
    setShowLessonList(true);
  };

  const handleResetDemo = () => {
    resetDemo();
    setShowLessonList(false);
    setListClassFilter('Class 2');
    setListSubjectFilter(null);
    setLangFilter('all');
    setSmallestOnly(false);
    setActiveActivityGame('hub');
    setReaderLessonId(null);
    setQrLessonId(null);
  };

  const isFullScreenMode = Boolean(readerLesson || qrLesson);

  return (
    <AppShell
      t={t}
      uiLanguage={state.language}
      onSelectLanguage={setLanguage}
      themeMode={state.theme}
      onToggleTheme={toggleTheme}
      isOffline={state.isOffline}
      onToggleNetwork={toggleOffline}
      activeRole={state.activeRole}
      onSelectRole={handleSelectRole}
      studentTab={state.activeStudentTab}
      onSelectStudentTab={handleSelectStudentTab}
      onClickHome={handleClickHome}
      onResetDemo={handleResetDemo}
      toastMessage={state.toastMessage}
      hideSubHeaderAndNav={isFullScreenMode}
    >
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
        <LessonReader
          t={t}
          uiLanguage={state.language}
          lesson={readerLesson}
          initialStep={readerInitialStep}
          isSaved={state.savedOfflineIds.includes(readerLesson.id)}
          onToggleSave={toggleSaveOffline}
          onClose={() => setReaderLessonId(null)}
          onOpenQr={(lesson) => setQrLessonId(lesson.id)}
          onStepProgress={setContinueStep}
          onCompleteQuiz={completeLessonQuiz}
          onBackToLearn={() => {
            setReaderLessonId(null);
            setStudentTab('learn');
            setShowLessonList(false);
          }}
        />
      ) : state.activeRole === 'teacher' ? (
        <TeacherWorkspaceView
          t={t}
          isOffline={state.isOffline}
          onSubmitUpload={submitTeacherUpload}
        />
      ) : state.activeRole === 'admin' ? (
        <SchoolAdminView
          t={t}
          isOffline={state.isOffline}
          uploads={state.uploads}
          onToggleTeacherPick={toggleTeacherPick}
          onModerate={moderateUpload}
        />
      ) : state.activeRole === 'officer' ? (
        <EducationOfficerView t={t} analytics={state.analytics} />
      ) : state.activeStudentTab === 'activities' ? (
        <ActivitiesView
          t={t}
          uiLanguage={state.language}
          selectedClass={state.selectedClass}
          activeGame={activeActivityGame}
          onSelectGame={setActiveActivityGame}
          onCompleteRound={completeGameRound}
        />
      ) : state.activeStudentTab === 'vault' ? (
        <OfflineVaultView
          t={t}
          savedLessons={savedLessons}
          onOpenLesson={(lesson) => handleOpenLesson(lesson)}
          onRemoveSaved={toggleSaveOffline}
        />
      ) : state.activeStudentTab === 'qa' ? (
        <ClassroomQaView
          t={t}
          isOffline={state.isOffline}
          selectedClass={state.selectedClass}
          questions={state.questions}
          onAddQuestion={addQuestion}
        />
      ) : showLessonList ? (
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
          onOpenLesson={(lesson) => handleOpenLesson(lesson)}
        />
      ) : (
        <StudentHome
          t={t}
          uiLanguage={state.language}
          stars={state.stars}
          streakDays={state.streakDays}
          continueStep={state.continueStep}
          selectedClass={state.selectedClass}
          selectedLangFilter={langFilter}
          smallestOnly={smallestOnly}
          lessons={state.lessons}
          onContinueLearning={handleContinueLearning}
          onSelectClass={handleSelectClassFromHome}
          onSelectSubject={handleSelectSubjectFromHome}
          onSelectLangFilter={setLangFilter}
          onToggleSmallest={() => setSmallestOnly((prev) => !prev)}
          onOpenLesson={(lesson) => handleOpenLesson(lesson)}
          onClearFilters={() => {
            setLangFilter('all');
            setSmallestOnly(false);
          }}
        />
      )}
    </AppShell>
  );
}
