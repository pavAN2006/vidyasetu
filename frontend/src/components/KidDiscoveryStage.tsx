import React, { useEffect, useMemo, useState } from 'react';
import { Mic, Play, Search, Star, Volume2, Zap } from 'lucide-react';
import {
  GradeLevel,
  KidGenre,
  LessonItem,
  LibraryBookItem,
  UiLanguage,
} from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import {
  ARCHIVE_ILLUSTRATED_BOOKS,
  CURATED_PORTAL_BOOKS,
  GUTENBERG_CLASSICS,
  lessonToLibraryBook,
} from '../data/libraryCatalog.ts';
import { getAllCachedWebBooks, searchPublicBooks } from '../lib/libraryApi.ts';
import { getRecommendedLessons, loadMastery } from '../store/mastery.ts';
import { GenreIconSvg, KidBookCoverSvg, SetuOwlMascotSvg } from './KidIllustrations.tsx';
import { StoryPreviewPanel } from './StoryPreviewPanel.tsx';

interface KidDiscoveryStageProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  stars: number;
  streakDays: number;
  lessons: LessonItem[];
  bookmarkIds: string[];
  selectedClass: GradeLevel | 'ALL';
  onSelectClass: (grade: GradeLevel | 'ALL') => void;
  onContinueReading: () => void;
  onOpenLocalLesson: (lesson: LessonItem) => void;
  onOpenWebBook: (book: LibraryBookItem) => void;
  onToggleBookmark: (bookId: string, title?: string) => void;
}

const GENRES: KidGenre[] = ['stories', 'science', 'math', 'heroes'];
const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

const GENRE_TILE_STYLES: Record<KidGenre, string> = {
  stories:
    'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A]',
  science:
    'bg-[#E0F2FE] border-[#0284C7] text-[#075985] dark:bg-[#10263A] dark:text-[#BAE6FD]',
  math: 'bg-[#FCE7F3] border-[#EC4899] text-[#9D174D] dark:bg-[#2E1926] dark:text-[#FBCFE8]',
  heroes:
    'bg-[#EDE9FE] border-[#7C3AED] text-[#5B21B6] dark:bg-[#251B3A] dark:text-[#DDD6FE]',
};

export const KidDiscoveryStage: React.FC<KidDiscoveryStageProps> = ({
  t,
  uiLanguage,
  stars,
  streakDays,
  lessons,
  bookmarkIds,
  selectedClass,
  onSelectClass,
  onContinueReading,
  onOpenLocalLesson,
  onOpenWebBook,
  onToggleBookmark,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<KidGenre | 'all'>('all');
  const [webBooks, setWebBooks] = useState<LibraryBookItem[]>(() => getAllCachedWebBooks());
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);
  const [selectedBook, setSelectedBook] = useState<LibraryBookItem | null>(null);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  // Debounce search (350ms)
  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQuery(searchQuery.trim()), 350);
    return () => window.clearTimeout(id);
  }, [searchQuery]);

  // Query children-scoped Open Library + Gutendex APIs (with offline cache)
  useEffect(() => {
    if (!debouncedQuery) {
      setWebBooks(getAllCachedWebBooks());
      setIsSearchingWeb(false);
      return;
    }
    const controller = new AbortController();
    setIsSearchingWeb(true);
    searchPublicBooks(debouncedQuery, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) setWebBooks(res.books);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsSearchingWeb(false);
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  const handleVoiceSearch = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        start: () => void;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onend: () => void;
        onerror: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        start: () => void;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onend: () => void;
        onerror: () => void;
      };
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) return;
    try {
      const recognition = new Rec();
      recognition.lang = uiLanguage === 'kn' ? 'kn-IN' : uiLanguage === 'hi' ? 'hi-IN' : 'en-IN';
      setIsListeningVoice(true);
      recognition.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        if (transcript) setSearchQuery(transcript);
      };
      recognition.onend = () => setIsListeningVoice(false);
      recognition.onerror = () => setIsListeningVoice(false);
      recognition.start();
    } catch {
      setIsListeningVoice(false);
    }
  };

  const mastery = useMemo(() => loadMastery(), [stars]);
  const pickedLessons = useMemo(() => {
    const multiPageBooks = lessons.filter(
      (l) => l.contentType === 'pdf' || (Array.isArray(l.pages) && l.pages.length >= 4)
    );
    return getRecommendedLessons(
      multiPageBooks.length > 0 ? multiPageBooks : lessons,
      [],
      mastery,
      2
    );
  }, [lessons, mastery]);

  const allBooks = useMemo(() => {
    // Include ONLY real multi-page books (6+ pages) and PDFs from local lessons — never 2-sentence micro-lessons
    const realLocalBooks = lessons
      .filter(
        (l) =>
          l.contentType === 'pdf' ||
          (Array.isArray(l.pages) && l.pages.length >= 4)
      )
      .map(lessonToLibraryBook);

    const combined = [
      ...realLocalBooks,
      ...CURATED_PORTAL_BOOKS,
      ...GUTENBERG_CLASSICS,
      ...ARCHIVE_ILLUSTRATED_BOOKS,
      ...webBooks,
    ];
    const seen = new Set<string>();
    return combined.filter((b) => {
      if (seen.has(b.id)) return false;
      seen.add(b.id);
      return true;
    });
  }, [lessons, webBooks]);

  const filteredBooks = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    return allBooks.filter((book) => {
      if (selectedGenre !== 'all' && book.genre !== selectedGenre) return false;
      if (selectedClass !== 'ALL' && !book.grades.includes(selectedClass)) return false;
      if (q && (book.source === 'local' || book.source === 'portal')) {
        const hay = `${book.title} ${book.author} ${book.description} ${book.sourceLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allBooks, debouncedQuery, selectedGenre, selectedClass]);

  // Keep a default book selected in the desktop preview panel
  const activePreviewBook = selectedBook || filteredBooks[0] || allBooks[0] || null;

  const handleSelectBook = (book: LibraryBookItem) => {
    setSelectedBook(book);
    setMobilePreviewOpen(true);
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-5 min-w-0">
      {/* CENTER DISCOVERY STAGE */}
      <div className="flex-1 w-full min-w-0 space-y-6">
        {/* Rounded Voice + Text Smart Search Bar */}
        <div className="relative flex items-center">
          <Search
            className="w-5 h-5 text-[#64748B] pointer-events-none absolute left-4"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isListeningVoice ? t.kidsUi.voiceListening : t.kidsUi.searchPlaceholder}
            aria-label={t.library.searchAria}
            className="w-full min-h-[54px] pl-12 pr-14 rounded-3xl border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 bg-white dark:bg-[#1B2230] text-sm font-bold text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#059669]"
          />
          <button
            type="button"
            onClick={handleVoiceSearch}
            aria-label={t.kidsUi.voiceSearchAria}
            className={`absolute right-2 min-h-[40px] min-w-[40px] rounded-2xl flex items-center justify-center cursor-pointer active:scale-95 transition-transform ${
              isListeningVoice
                ? 'bg-[#EC4899] text-white'
                : 'bg-[#ECFDF5] text-[#059669] dark:bg-[#0F2B22] dark:text-[#6EE7B7]'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {/* Welcome Hero Banner with Setu the Owl */}
        <section className="rounded-3xl bg-[#059669] dark:bg-[#0B3B2E] border-2 border-[#047857] border-b-4 p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <SetuOwlMascotSvg className="w-24 h-24 shrink-0" />
          <div className="flex-1 text-center sm:text-left space-y-2">
            <h1 className="text-2xl sm:text-[28px] font-black leading-tight text-white">
              {t.kidsUi.heroGreeting}
            </h1>
            <p className="text-sm font-semibold text-emerald-50">{t.kidsUi.heroSubtitle}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#92400E] px-3 py-1 text-xs font-black">
                <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {stars} {t.home.starsSuffix}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#92400E] px-3 py-1 text-xs font-black">
                <Zap className="w-3.5 h-3.5 text-[#D97706]" />
                {streakDays}
                {t.home.streakSuffix}
              </span>
              <button
                type="button"
                onClick={onContinueReading}
                className="min-h-[48px] px-5 py-2 rounded-2xl bg-white text-[#059669] border-b-4 border-emerald-200 text-sm font-black inline-flex items-center gap-2 cursor-pointer active:scale-95 transition-transform indic-safe"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>{t.kidsUi.continueReading}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Picked Just for You (2 Wide Illustrated Cards) */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-[#0F172A] dark:text-white">
            {t.kidsUi.pickedForYou}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pickedLessons.map((lesson) => {
              const book = lessonToLibraryBook(lesson);
              const genre: KidGenre = book.genre || 'stories';
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectBook(book)}
                  className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-4 text-left flex items-center gap-4 cursor-pointer active:scale-95 transition-transform hover:border-[#059669]"
                >
                  <div className="w-24 shrink-0">
                    <KidBookCoverSvg genre={genre} className="w-24 h-20" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-black ${GENRE_TILE_STYLES[genre]}`}
                    >
                      {t.kidsUi.genres[genre]}
                    </span>
                    <p className="text-base font-black text-[#0F172A] dark:text-white leading-snug truncate">
                      {lesson.title}
                    </p>
                    <p className="text-xs font-bold text-[#64748B] dark:text-slate-400">
                      {t.home.classes[lesson.grade]} · {book.readMinutes} {t.kidsUi.minRead}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Graphical Genre Shelf + Class/Offline Pills */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-[#0F172A] dark:text-white">
            {t.kidsUi.genresTitle}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setSelectedGenre(active ? 'all' : genre)}
                  aria-pressed={active}
                  className={`min-h-[98px] rounded-3xl border-2 border-b-4 p-3 flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer active:scale-95 transition-transform indic-safe ${
                    GENRE_TILE_STYLES[genre]
                  } ${active ? 'ring-2 ring-[#059669] ring-offset-2 dark:ring-offset-[#141923]' : ''}`}
                >
                  <GenreIconSvg genre={genre} className="w-10 h-10" />
                  <span className="text-xs font-black leading-tight">
                    {t.kidsUi.genres[genre]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact Class 1-5 Pills (Horizontally scrollable on mobile) */}
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pt-1 pb-1">
            <button
              type="button"
              onClick={() => onSelectClass('ALL')}
              className={`min-h-[44px] shrink-0 px-3.5 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer active:scale-95 whitespace-nowrap indic-safe ${
                selectedClass === 'ALL'
                  ? 'bg-[#059669] text-white border-[#047857]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#1B2230] dark:text-slate-300 dark:border-slate-700'
              }`}
            >
              {t.kidsUi.allGenres}
            </button>
            {GRADES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onSelectClass(g)}
                className={`min-h-[44px] shrink-0 px-3 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer active:scale-95 whitespace-nowrap indic-safe ${
                  selectedClass === g
                    ? 'bg-[#059669] text-white border-[#047857]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#1B2230] dark:text-slate-300 dark:border-slate-700'
                }`}
              >
                {t.home.classes[g]}
              </button>
            ))}
          </div>
        </section>

        {/* Status Notice */}
        {isSearchingWeb && (
          <div className="rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] text-[#059669] p-3 text-xs font-extrabold">
            {t.library.searchingWeb}
          </div>
        )}

        {/* Storybook Grid */}
        <section>
          {filteredBooks.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#475569] dark:text-slate-300">
                {t.lessonList.emptyState}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGenre('all');
                  onSelectClass('ALL');
                }}
                className="min-h-[48px] px-5 py-2 rounded-2xl bg-[#059669] text-white font-extrabold text-sm cursor-pointer active:scale-95 indic-safe"
              >
                {t.lessonList.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredBooks.map((book) => {
                const genre: KidGenre = book.genre || 'stories';
                const langLabel =
                  book.language === 'multi'
                    ? t.library.multiLanguageLabel
                    : t.contentLanguages[book.language];
                const isSelected = activePreviewBook?.id === book.id;

                return (
                  <article
                    key={book.id}
                    onClick={() => handleSelectBook(book)}
                    className={`rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-b-4 p-3.5 flex flex-col justify-between gap-2.5 cursor-pointer active:scale-95 transition-all ${
                      isSelected
                        ? 'border-[#059669] ring-2 ring-[#ECFDF5] dark:ring-[#0F2B22]'
                        : 'border-[#E2E8F0] dark:border-slate-700 hover:border-[#059669]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <KidBookCoverSvg genre={genre} className="w-full h-24" />
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-black">
                        <span
                          className={`px-2 py-0.5 rounded-full border ${GENRE_TILE_STYLES[genre]}`}
                        >
                          {book.sourceLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[#475569] dark:text-slate-300 indic-safe">
                          {langLabel}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-[#0F172A] dark:text-white leading-snug line-clamp-2 break-words">
                        {book.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-[#64748B] dark:text-slate-400 pt-1">
                      <span className="font-mono-tabular">
                        {book.readMinutes || 3} {t.kidsUi.minRead}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#059669] dark:text-[#6EE7B7]">
                        <Volume2 className="w-3.5 h-3.5" />
                        {book.source === 'local' ? '⚡' : '↗'}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* RIGHT STORY PREVIEW PANEL (Desktop lg+) */}
      <div className="hidden lg:block w-80 shrink-0 sticky top-5">
        <StoryPreviewPanel
          t={t}
          uiLanguage={uiLanguage}
          book={activePreviewBook}
          isBookmarked={Boolean(
            activePreviewBook &&
              bookmarkIds.includes(activePreviewBook.localLesson?.id || activePreviewBook.id)
          )}
          onOpenLocalLesson={onOpenLocalLesson}
          onOpenWebBook={onOpenWebBook}
          onToggleBookmark={onToggleBookmark}
        />
      </div>

      {/* MOBILE / TABLET SLIDE-UP PREVIEW SHEET (< 1024px) */}
      {mobilePreviewOpen && activePreviewBook && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#0F172A]/60 flex items-end justify-center p-0 sm:p-4 no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setMobilePreviewOpen(false)}
        >
          <div
            className="w-full sm:max-w-md max-h-[88dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <StoryPreviewPanel
              t={t}
              uiLanguage={uiLanguage}
              book={activePreviewBook}
              isBookmarked={Boolean(
                bookmarkIds.includes(activePreviewBook.localLesson?.id || activePreviewBook.id)
              )}
              onCloseMobile={() => setMobilePreviewOpen(false)}
              onOpenLocalLesson={(lesson) => {
                setMobilePreviewOpen(false);
                onOpenLocalLesson(lesson);
              }}
              onOpenWebBook={(b) => {
                setMobilePreviewOpen(false);
                onOpenWebBook(b);
              }}
              onToggleBookmark={onToggleBookmark}
            />
          </div>
        </div>
      )}
    </div>
  );
};
