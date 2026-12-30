import React, { useEffect, useMemo, useState } from 'react';
import {
  ActiveActivityGame,
  GradeLevel,
  LessonItem,
  LibraryBookItem,
  StudentTab,
  UserRole,
} from './types.ts';
import { TRANSLATIONS } from './i18n/translations.ts';
import { useVidyaSetu } from './store/VidyaSetuContext.tsx';
import { fetchBookPages } from './lib/libraryApi.ts';
import { AppShell } from './components/AppShell.tsx';
import { StudentHomeDashboard } from './components/StudentHomeDashboard.tsx';
import { KidDiscoveryStage } from './components/KidDiscoveryStage.tsx';
import { BookReader } from './components/BookReader.tsx';
import { ArchiveReaderModal } from './components/ArchiveReaderModal.tsx';
import { PdfViewerModal } from './components/PdfViewerModal.tsx';
import { ActivitiesView } from './components/ActivitiesView.tsx';
import { BookmarksView } from './components/BookmarksView.tsx';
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
    setRole,
    setStudentTab,
    setSelectedClass,
    toggleBookmark,
    recordLessonOpen,
    completeGameRound,
    addQuestion,
    answerQuestion,
    syncFromBackend,
    submitTeacherUpload,
    toggleTeacherPick,
    moderateUpload,
    resetDemo,
  } = useVidyaSetu();

  const t = TRANSLATIONS[state.language];

  const [listClassFilter, setListClassFilter] = useState<GradeLevel | 'ALL'>(state.selectedClass);

  const [activeActivityGame, setActiveActivityGame] = useState<ActiveActivityGame>('hub');
  const [activitiesSubMode, setActivitiesSubMode] = useState<'quizzes' | 'games'>('games');
  const [readerLessonId, setReaderLessonId] = useState<string | null>(null);
  const [customReaderLesson, setCustomReaderLesson] = useState<LessonItem | null>(null);
  const [isLoadingBookPages, setIsLoadingBookPages] = useState(false);
  const [bookLoadError, setBookLoadError] = useState<string | null>(null);
  const [activeWebBook, setActiveWebBook] = useState<LibraryBookItem | null>(null);
  const [archiveBook, setArchiveBook] = useState<LibraryBookItem | null>(null);
  const [pdfModal, setPdfModal] = useState<{ title: string; fileUrl: string; subtitle?: string } | null>(null);
  const [qrLessonId, setQrLessonId] = useState<string | null>(null);

  // Support QR /l/:slug routes and ?lesson= deep links
  useEffect(() => {
    const resolveRoute = () => {
      const match = window.location.pathname.match(/^\/l\/([^/]+)\/?$/);
      const slugOrId =
        match?.[1] ? decodeURIComponent(match[1]) : new URLSearchParams(window.location.search).get('lesson');
      if (!slugOrId) return;
      const found = state.lessons.find((l) => l.slug === slugOrId || l.id === slugOrId);
      if (found) {
        setRole('student');
        setStudentTab('learn');
        setQrLessonId(null);
        setReaderLessonId(found.id);
      }
    };
    resolveRoute();
    window.addEventListener('popstate', resolveRoute);
    return () => window.removeEventListener('popstate', resolveRoute);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const readerLesson = useMemo(
    () => customReaderLesson || state.lessons.find((l) => l.id === readerLessonId) || null,
    [customReaderLesson, state.lessons, readerLessonId]
  );

  const qrLesson = useMemo(
    () =>
      (customReaderLesson && customReaderLesson.id === qrLessonId ? customReaderLesson : null) ||
      state.lessons.find((l) => l.id === qrLessonId) ||
      null,
    [customReaderLesson, state.lessons, qrLessonId]
  );

  const bookmarkedLessons = useMemo(
    () =>
      state.bookmarkIds
        .map((id) => state.lessons.find((l) => l.id === id))
        .filter((l): l is LessonItem => Boolean(l)),
    [state.lessons, state.bookmarkIds]
  );

  const handleClickHome = () => {
    setReaderLessonId(null);
    setQrLessonId(null);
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
    if (tab === 'activities') {
      setActiveActivityGame('hub');
    }
  };

  const handleOpenLesson = (lesson: LessonItem, step?: number) => {
    if (lesson.contentType === 'pdf' && lesson.fileUrl) {
      setPdfModal({
        title: lesson.title,
        fileUrl: lesson.fileUrl,
        subtitle: `${lesson.grade} · ${lesson.subject} · ${lesson.authorName}`,
      });
      return;
    }
    const existsInStore = state.lessons.some((l) => l.id === lesson.id);
    if (existsInStore) {
      setCustomReaderLesson(null);
      setReaderLessonId(lesson.id);
    } else {
      setReaderLessonId(null);
      setCustomReaderLesson(lesson);
    }
    recordLessonOpen(lesson, step);
  };

  const handleOpenWebBook = (book: LibraryBookItem) => {
    if (book.contentType === 'pdf' && book.fileUrl) {
      setPdfModal({
        title: book.title,
        fileUrl: book.fileUrl,
        subtitle: `${book.sourceLabel} · ${book.author}`,
      });
      return;
    }
    if (book.localLesson) {
      handleOpenLesson(book.localLesson);
      return;
    }
    if (book.iaId) {
      setArchiveBook(book);
      return;
    }
    if (book.textUrl) {
      setReaderLessonId(null);
      setActiveWebBook(book);
      setBookLoadError(null);
      setIsLoadingBookPages(true);
      setCustomReaderLesson({
        id: book.id,
        lessonCode: 'GUTENBERG',
        slug: book.id,
        title: book.title,
        objective: book.description,
        grade: book.grades[0] || 'Class 4',
        subject: 'English',
        language: book.language === 'multi' ? 'en' : book.language,
        sizeKb: 48,
        authorName: book.author,
        genre: book.genre || 'stories',
        readMinutes: book.readMinutes || 15,
        sectionHeading: book.title,
        bodyText: book.description,
        pages: [book.description],
        visualType: 'book',
        summaryText: book.description,
        quiz: [],
        completionRewardText: '',
      });

      void fetchBookPages(book).then((payload) => {
        if (payload.error || payload.pages.length === 0) {
          setBookLoadError(payload.error || 'Could not load book pages.');
          setIsLoadingBookPages(false);
          return;
        }
        const tempLesson: LessonItem = {
          id: book.id,
          lessonCode: 'GUTENBERG',
          slug: book.id,
          title: payload.title || book.title,
          objective: `${book.author} · ${payload.totalPages} pages`,
          grade: book.grades[0] || 'Class 4',
          subject: 'English',
          language: book.language === 'multi' ? 'en' : book.language,
          sizeKb: Math.max(12, Math.round(payload.pages.join('').length / 1024)),
          authorName: book.author,
          genre: book.genre || 'stories',
          readMinutes: Math.max(5, payload.totalPages),
          sectionHeading: payload.title || book.title,
          bodyText: payload.pages[0] || book.description,
          pages: payload.pages,
          visualType: 'book',
          summaryText: book.description,
          quiz: [],
          completionRewardText: '',
        };
        setBookLoadError(null);
        setCustomReaderLesson(tempLesson);
        setIsLoadingBookPages(false);
      });
    }
  };

  const handleContinueLearning = (step?: number) => {
    const targetId =
      state.language === 'kn'
        ? 'c3-plants-kn'
        : state.language === 'hi'
        ? 'book-two-goats-hi'
        : 'c2-mangoes';
    const target =
      state.lessons.find((l) => l.id === targetId) || state.lessons[0] || null;
    if (target) {
      handleOpenLesson(target, step ?? state.continueStep);
    }
  };

  const handleResetDemo = () => {
    resetDemo();
    setListClassFilter('Class 2');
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
      activeRole={state.activeRole}
      onSelectRole={handleSelectRole}
      studentTab={state.activeStudentTab}
      onSelectStudentTab={handleSelectStudentTab}
      stars={state.stars}
      streakDays={state.streakDays}
      bookmarkCount={bookmarkedLessons.length}
      onClickHome={handleClickHome}
      onResetDemo={handleResetDemo}
      toastMessage={state.toastMessage}
      hideSubHeaderAndNav={isFullScreenMode}
    >
      {pdfModal ? (
        <PdfViewerModal
          title={pdfModal.title}
          fileUrl={pdfModal.fileUrl}
          subtitle={pdfModal.subtitle}
          onClose={() => setPdfModal(null)}
        />
      ) : null}
      {archiveBook ? (
        <ArchiveReaderModal
          book={archiveBook}
          isBookmarked={state.bookmarkIds.includes(archiveBook.id)}
          onToggleBookmark={() => toggleBookmark(archiveBook.id, archiveBook.title)}
          onBack={() => setArchiveBook(null)}
        />
      ) : qrLesson ? (
        <QrNoticeboardView
          t={t}
          lesson={qrLesson}
          onBackToLesson={() => {
            setReaderLessonId(qrLesson.id);
            setQrLessonId(null);
          }}
        />
      ) : readerLesson ? (
        <BookReader
          t={t}
          uiLanguage={state.language}
          lesson={readerLesson}
          isLoadingPages={isLoadingBookPages}
          loadError={bookLoadError}
          onRetryLoad={activeWebBook ? () => handleOpenWebBook(activeWebBook) : undefined}
          isBookmarked={state.bookmarkIds.includes(readerLesson.id)}
          onToggleBookmark={toggleBookmark}
          onClose={() => {
            setCustomReaderLesson(null);
            setReaderLessonId(null);
            setActiveWebBook(null);
            setBookLoadError(null);
            setIsLoadingBookPages(false);
          }}
          onOpenQr={(lesson) => setQrLessonId(lesson.id)}
        />
      ) : state.activeRole === 'teacher' ? (
        <TeacherWorkspaceView
          t={t}
          uiLanguage={state.language}
          questions={state.questions}
          onAnswerQuestion={answerQuestion}
          onSubmitUpload={submitTeacherUpload}
        />
      ) : state.activeRole === 'admin' ? (
        <SchoolAdminView
          t={t}
          uiLanguage={state.language}
          uploads={state.uploads}
          lessons={state.lessons}
          onToggleTeacherPick={toggleTeacherPick}
          onModerate={(id, decision) => {
            moderateUpload(id, decision);
            if (decision === 'approve') {
              void syncFromBackend();
            }
          }}
        />
      ) : state.activeRole === 'officer' ? (
        <EducationOfficerView
          t={t}
          uiLanguage={state.language}
          analytics={state.analytics}
        />
      ) : state.activeStudentTab === 'activities' ? (
        <ActivitiesView
          t={t}
          uiLanguage={state.language}
          selectedClass={state.selectedClass}
          activeGame={activeActivityGame}
          initialSubMode={activitiesSubMode}
          onSelectGame={setActiveActivityGame}
          onCompleteRound={completeGameRound}
        />
      ) : state.activeStudentTab === 'bookmarks' ? (
        <BookmarksView
          t={t}
          bookmarkedLessons={bookmarkedLessons}
          onOpenLesson={(lesson) => handleOpenLesson(lesson)}
          onRemoveBookmark={(id) => toggleBookmark(id)}
        />
      ) : state.activeStudentTab === 'qa' ? (
        <ClassroomQaView
          t={t}
          selectedClass={state.selectedClass}
          questions={state.questions}
          onAddQuestion={addQuestion}
        />
      ) : state.activeStudentTab === 'home' ? (
        <StudentHomeDashboard
          t={t}
          stars={state.stars}
          streakDays={state.streakDays}
          selectedClass={state.selectedClass}
          lessons={state.lessons}
          onContinueReading={() => handleContinueLearning(state.continueStep)}
          onOpenLesson={(lesson) => handleOpenLesson(lesson)}
          onJumpTab={(tab, sub) => {
            if (sub) setActivitiesSubMode(sub);
            setActiveActivityGame('hub');
            setStudentTab(tab);
          }}
        />
      ) : (
        <KidDiscoveryStage
          t={t}
          uiLanguage={state.language}
          stars={state.stars}
          streakDays={state.streakDays}
          lessons={state.lessons}
          bookmarkIds={state.bookmarkIds}
          selectedClass={listClassFilter}
          onSelectClass={(grade) => {
            setListClassFilter(grade);
            if (grade !== 'ALL') setSelectedClass(grade);
          }}
          onContinueReading={() => handleContinueLearning(state.continueStep)}
          onOpenLocalLesson={(lesson) => handleOpenLesson(lesson)}
          onOpenWebBook={handleOpenWebBook}
          onToggleBookmark={toggleBookmark}
        />
      )}
    </AppShell>
  );
}
