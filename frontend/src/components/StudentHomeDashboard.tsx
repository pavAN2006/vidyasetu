import React, { useMemo } from 'react';
import { BookOpen, FileText, Gamepad2, Play, Sparkles, Star, Trophy, Zap } from 'lucide-react';
import { GradeLevel, KidGenre, LessonItem, StudentTab } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { inferLessonGenre } from '../data/libraryCatalog.ts';
import { getRecommendedLessons, loadMastery } from '../store/mastery.ts';
import { KidBookCoverSvg, SetuOwlMascotSvg } from './KidIllustrations.tsx';

interface StudentHomeDashboardProps {
  t: UiTranslation;
  stars: number;
  streakDays: number;
  selectedClass: GradeLevel;
  lessons: LessonItem[];
  onContinueReading: () => void;
  onOpenLesson: (lesson: LessonItem) => void;
  onJumpTab: (tab: StudentTab, subMode?: 'quizzes' | 'games') => void;
}

const GENRE_BADGE: Record<KidGenre, string> = {
  stories: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]',
  science: 'bg-[#E0F2FE] text-[#075985] border-[#0284C7]',
  math: 'bg-[#FCE7F3] text-[#9D174D] border-[#EC4899]',
  heroes: 'bg-[#EDE9FE] text-[#5B21B6] border-[#7C3AED]',
};

export const StudentHomeDashboard: React.FC<StudentHomeDashboardProps> = ({
  t,
  stars,
  streakDays,
  lessons,
  onContinueReading,
  onOpenLesson,
  onJumpTab,
}) => {
  const mastery = useMemo(() => loadMastery(), [stars]);
  const realBooks = useMemo(
    () =>
      lessons.filter(
        (l) => l.contentType === 'pdf' || (Array.isArray(l.pages) && l.pages.length >= 4)
      ),
    [lessons]
  );
  const recommended = useMemo(
    () => getRecommendedLessons(realBooks.length > 0 ? realBooks : lessons, [], mastery, 3),
    [realBooks, lessons, mastery]
  );

  // Newly added by teachers (PDF uploads or Teacher Picks created dynamically)
  const newlyAdded = useMemo(() => {
    const teacherCreated = realBooks.filter(
      (l) => l.contentType === 'pdf' || l.id.startsWith('teacher-') || l.id.startsWith('lesson-')
    );
    return teacherCreated.length > 0
      ? teacherCreated.slice(0, 4)
      : realBooks.filter((l) => l.isTeacherPick).slice(0, 3);
  }, [realBooks]);

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <section className="rounded-3xl bg-[#059669] dark:bg-[#0B3B2E] border-2 border-[#047857] border-b-4 p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-5">
        <SetuOwlMascotSvg className="w-24 h-24 shrink-0" />
        <div className="flex-1 text-center sm:text-left space-y-2.5">
          <h1 className="text-2xl sm:text-[28px] font-black leading-tight text-white">
            {t.kidsUi.heroGreeting}
          </h1>
          <p className="text-sm font-semibold text-emerald-50">{t.kidsUi.heroSubtitle}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] px-3.5 py-1 text-xs font-black">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {stars} {t.home.starsSuffix}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] px-3.5 py-1 text-xs font-black">
              <Zap className="w-3.5 h-3.5 text-[#D97706]" />
              {streakDays} {t.home.streakSuffix}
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

      {/* Quick Jump Cards: Library, Quizzes, Games */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <button
          type="button"
          onClick={() => onJumpTab('learn')}
          className="rounded-3xl bg-[#FEF3C7] dark:bg-[#2E2514] border-2 border-[#F59E0B] border-b-4 p-4 flex items-center gap-3 text-left cursor-pointer active:scale-95 transition-transform"
        >
          <span className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-base font-black text-[#92400E] dark:text-[#FDE68A]">Library</p>
            <p className="text-xs font-bold text-[#92400E]/80 dark:text-amber-200">
              {lessons.length}+ books to read
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('activities', 'quizzes')}
          className="rounded-3xl bg-[#E0F2FE] dark:bg-[#10263A] border-2 border-[#0284C7] border-b-4 p-4 flex items-center gap-3 text-left cursor-pointer active:scale-95 transition-transform"
        >
          <span className="w-12 h-12 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-base font-black text-[#075985] dark:text-[#BAE6FD]">Quizzes</p>
            <p className="text-xs font-bold text-[#075985]/80 dark:text-sky-200">
              15 fun Class 1–5 quizzes
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('activities', 'games')}
          className="rounded-3xl bg-[#FCE7F3] dark:bg-[#2E1926] border-2 border-[#EC4899] border-b-4 p-4 flex items-center gap-3 text-left cursor-pointer active:scale-95 transition-transform"
        >
          <span className="w-12 h-12 rounded-2xl bg-[#EC4899] text-white flex items-center justify-center shrink-0">
            <Gamepad2 className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-base font-black text-[#9D174D] dark:text-[#FBCFE8]">Games</p>
            <p className="text-xs font-bold text-[#9D174D]/80 dark:text-pink-200">
              Match, Math Lab & Riddles
            </p>
          </div>
        </button>
      </section>

      {/* Recommended For You */}
      <section className="space-y-3">
        <h2 className="text-base font-black text-[#0F172A] dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#059669]" />
          <span>{t.kidsUi.pickedForYou}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recommended.map((lesson) => {
            const genre = inferLessonGenre(lesson);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onOpenLesson(lesson)}
                className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-4 text-left flex flex-col gap-2.5 cursor-pointer active:scale-95 hover:border-[#059669] transition-all"
              >
                <KidBookCoverSvg genre={genre} className="w-full h-24" />
                <span
                  className={`self-start px-2.5 py-0.5 rounded-full border text-[10px] font-black ${GENRE_BADGE[genre]}`}
                >
                  {t.kidsUi.genres[genre]}
                </span>
                <p className="text-sm font-black text-[#0F172A] dark:text-white line-clamp-2 leading-snug">
                  {lesson.title}
                </p>
                <p className="text-[11px] font-bold text-[#64748B] dark:text-slate-400">
                  {t.home.classes[lesson.grade]} · {lesson.readMinutes || 3} {t.kidsUi.minRead}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Newly Added by Teachers */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-black text-[#0F172A] dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#059669]" />
            <span>Newly Added by Teachers</span>
          </h2>
          <button
            type="button"
            onClick={() => onJumpTab('learn')}
            className="text-xs font-extrabold text-[#059669] dark:text-[#6EE7B7] cursor-pointer hover:underline"
          >
            View all books →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {newlyAdded.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onOpenLesson(lesson)}
              className="rounded-2xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-4 text-left flex items-center justify-between gap-3 cursor-pointer active:scale-95 hover:border-[#059669] transition-all"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-lg bg-[#ECFDF5] text-[#059669] text-[10px] font-black">
                    {lesson.contentType === 'pdf' ? 'PDF' : 'Teacher Pick'}
                  </span>
                  <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400">
                    {t.home.classes[lesson.grade]}
                  </span>
                </div>
                <p className="text-sm font-black text-[#0F172A] dark:text-white truncate">
                  {lesson.title}
                </p>
                <p className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 truncate">
                  {lesson.authorName} · {lesson.sizeKb} KB
                </p>
              </div>
              <Play className="w-4 h-4 text-[#059669] shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
