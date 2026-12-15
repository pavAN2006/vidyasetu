import React, { useMemo, useState } from 'react';
import { Flame, Star, ArrowRight, Check } from 'lucide-react';
import { GradeNumber, LanguageFilter, LessonSummary, SubjectId, UiLanguage } from '../types.ts';
import { TranslationDictionary } from '../i18n/translations.ts';
import { SubjectSvgIcon } from './SubjectIcons.tsx';

interface StudentHomeProps {
  t: TranslationDictionary;
  uiLang: UiLanguage;
  lessons: LessonSummary[];
  selectedGrade: GradeNumber;
  onSelectGrade: (grade: GradeNumber) => void;
  languageFilter: LanguageFilter;
  onSelectLanguageFilter: (filter: LanguageFilter) => void;
  selectedSubject: SubjectId | null;
  onSelectSubject: (subject: SubjectId) => void;
}

const GRADES: GradeNumber[] = [1, 2, 3, 4, 5];
const FILTERS: LanguageFilter[] = ['all', 'en', 'kn', 'hi', 'lite'];
const SUBJECTS: Array<{
  id: SubjectId;
  bgVar: string;
  borderVar: string;
  iconVar: string;
}> = [
  {
    id: 'math',
    bgVar: 'var(--vs-subj-math-bg)',
    borderVar: 'var(--vs-subj-math-border)',
    iconVar: 'var(--vs-subj-math-icon)',
  },
  {
    id: 'evs',
    bgVar: 'var(--vs-subj-evs-bg)',
    borderVar: 'var(--vs-subj-evs-border)',
    iconVar: 'var(--vs-subj-evs-icon)',
  },
  {
    id: 'english',
    bgVar: 'var(--vs-subj-english-bg)',
    borderVar: 'var(--vs-subj-english-border)',
    iconVar: 'var(--vs-subj-english-icon)',
  },
  {
    id: 'kannada',
    bgVar: 'var(--vs-subj-kannada-bg)',
    borderVar: 'var(--vs-subj-kannada-border)',
    iconVar: 'var(--vs-subj-kannada-icon)',
  },
  {
    id: 'hindi',
    bgVar: 'var(--vs-subj-hindi-bg)',
    borderVar: 'var(--vs-subj-hindi-border)',
    iconVar: 'var(--vs-subj-hindi-icon)',
  },
];

export const StudentHome: React.FC<StudentHomeProps> = ({
  t,
  lessons,
  selectedGrade,
  onSelectGrade,
  languageFilter,
  onSelectLanguageFilter,
  selectedSubject,
  onSelectSubject,
}) => {
  const [activeHeroStep, setActiveHeroStep] = useState<number>(2);
  const [heroNote, setHeroNote] = useState<string>('');

  // Compute filtered lesson count per subject for the selected Class + Language/Size filters
  const subjectCounts = useMemo(() => {
    const filtered = lessons.filter((item) => {
      if (item.grade !== selectedGrade) return false;
      if (languageFilter === 'en' && item.language !== 'en') return false;
      if (languageFilter === 'kn' && item.language !== 'kn') return false;
      if (languageFilter === 'hi' && item.language !== 'hi') return false;
      if (languageFilter === 'lite' && item.fileSizeKb >= 100) return false;
      return true;
    });

    const counts: Record<SubjectId, number> = {
      math: 0,
      evs: 0,
      english: 0,
      kannada: 0,
      hindi: 0,
    };
    for (const item of filtered) {
      counts[item.subject] += 1;
    }
    return counts;
  }, [lessons, selectedGrade, languageFilter]);

  return (
    <div className="space-y-6">
      {/* 1. HEADER: YOUR LEARNING SPACE / Ready to learn? + Stars & Streak Pills */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tabular text-[11px] font-extrabold tracking-widest uppercase text-[var(--vs-text-muted)]">
            {t.home.kicker}
          </p>
          <h1 className="mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--vs-text)]">
            {t.home.greeting}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-1 text-xs font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--vs-offline-bg)',
              color: 'var(--vs-offline-text)',
              borderColor: 'var(--vs-offline-border)',
            }}
          >
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{t.home.starsCount}</span>
          </span>

          <span
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-1 text-xs font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--vs-mint)',
              color: 'var(--vs-mint-text)',
              borderColor: 'var(--vs-synced-border)',
            }}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.home.streakCount}</span>
          </span>
        </div>
      </section>

      {/* 2. DARK-GREEN HERO CARD: CONTINUE LEARNING — Count with mangoes + 1 2 3 4 tiles */}
      <section
        aria-label={t.home.continueKicker}
        className="rounded-2xl border-[1.5px] border-[#064E3B] p-5 sm:p-6 text-white"
        style={{ backgroundColor: 'var(--vs-hero-bg)' }}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          {/* Left Content */}
          <div className="flex-1 space-y-3">
            <p className="font-mono-tabular text-[11px] font-extrabold tracking-widest uppercase text-emerald-200">
              {t.home.continueKicker}
            </p>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {t.home.heroTitle}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-emerald-100">
                {t.home.heroMeta}
              </p>
            </div>

            {/* Flat Crisp Progress Bar (2/4 = 50%) */}
            <div className="max-w-md space-y-1.5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-emerald-300"
                  style={{ width: `${(activeHeroStep / 4) * 100}%` }}
                />
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const next = activeHeroStep < 4 ? activeHeroStep + 1 : 1;
                  setActiveHeroStep(next);
                  setHeroNote(`${t.home.heroTitle} — ${t.home.stepOf} ${next}/4`);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-extrabold text-[#064E3B] hover:bg-[#E6F4EE] transition-colors cursor-pointer"
              >
                <span>{t.home.keepLearning}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              {heroNote && (
                <span className="text-xs font-semibold text-emerald-100">{heroNote}</span>
              )}
            </div>
          </div>

          {/* Right: 4 Numbered Step Tiles (1 2 3 4) */}
          <div
            className="grid grid-cols-4 gap-2.5 sm:gap-3 shrink-0"
            role="group"
            aria-label="Lesson steps"
          >
            {[1, 2, 3, 4].map((step) => {
              const isDone = step <= activeHeroStep;
              const isCurrent = step === activeHeroStep + 1 || (activeHeroStep === 4 && step === 4);
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    setActiveHeroStep(step);
                    setHeroNote(`${t.home.heroTitle} — ${t.home.stepOf} ${step}/4`);
                  }}
                  aria-label={`${t.home.stepOf} ${step}`}
                  aria-pressed={step === activeHeroStep}
                  className={`flex min-h-[56px] min-w-[56px] sm:min-h-[64px] sm:min-w-[64px] flex-col items-center justify-center rounded-xl border-2 font-mono-tabular text-lg font-extrabold transition-colors cursor-pointer ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-300 text-[#064E3B]'
                      : isCurrent
                      ? 'border-white bg-white/15 text-white'
                      : 'border-white/30 bg-white/5 text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  <span>{step}</span>
                  {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CHOOSE YOUR CLASS: 5 Horizontal Chips (Class 1–Class 5) */}
      <section aria-labelledby="choose-class-heading" className="space-y-2.5">
        <h2
          id="choose-class-heading"
          className="text-sm sm:text-base font-extrabold text-[var(--vs-text)]"
        >
          {t.home.chooseClass}
        </h2>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={t.home.chooseClass}
        >
          {GRADES.map((grade) => {
            const isActive = selectedGrade === grade;
            return (
              <button
                key={grade}
                type="button"
                onClick={() => onSelectGrade(grade)}
                aria-pressed={isActive}
                className="min-h-[48px] rounded-xl border-[1.5px] px-4 py-2 text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--vs-class-active-bg)',
                        color: 'var(--vs-class-active-text)',
                        borderColor: 'var(--vs-class-active-border)',
                      }
                    : {
                        backgroundColor: 'var(--vs-card)',
                        color: 'var(--vs-text)',
                        borderColor: 'var(--vs-border)',
                      }
                }
              >
                {t.home.classLabel[grade]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. LESSON LANGUAGE & SIZE FILTER BAR */}
      <section aria-labelledby="lang-size-heading" className="space-y-2.5">
        <h2
          id="lang-size-heading"
          className="text-sm sm:text-base font-extrabold text-[var(--vs-text)]"
        >
          {t.home.languageAndSize}
        </h2>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={t.home.languageAndSize}
        >
          {FILTERS.map((filterKey) => {
            const isActive = languageFilter === filterKey;
            return (
              <button
                key={filterKey}
                type="button"
                onClick={() => onSelectLanguageFilter(filterKey)}
                aria-pressed={isActive}
                className="min-h-[48px] rounded-xl border-[1.5px] px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--vs-mint)',
                        color: 'var(--vs-mint-text)',
                        borderColor: 'var(--vs-forest)',
                      }
                    : {
                        backgroundColor: 'var(--vs-card)',
                        color: 'var(--vs-text-muted)',
                        borderColor: 'var(--vs-border)',
                      }
                }
              >
                {t.home.filters[filterKey]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. EXPLORE SUBJECTS: 5 Color-Coded Subject Cards with Lesson Counts */}
      <section aria-labelledby="explore-subjects-heading" className="space-y-3">
        <h2
          id="explore-subjects-heading"
          className="text-sm sm:text-base font-extrabold text-[var(--vs-text)]"
        >
          {t.home.exploreSubjects}
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subj) => {
            const count = subjectCounts[subj.id];
            const info = t.home.subjects[subj.id];
            const isSelected = selectedSubject === subj.id;
            const countWord =
              count === 1 ? t.home.lessonSingular : t.home.lessonPlural;

            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onSelectSubject(subj.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[92px] items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition-colors cursor-pointer ${
                  isSelected ? 'ring-2 ring-[var(--vs-forest)] ring-offset-1' : ''
                }`}
                style={{
                  backgroundColor: subj.bgVar,
                  borderColor: subj.borderVar,
                }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/85 dark:bg-slate-900/80 border-[1.5px]"
                    style={{
                      borderColor: subj.borderVar,
                      color: subj.iconVar,
                    }}
                  >
                    <SubjectSvgIcon subject={subj.id} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-extrabold text-[var(--vs-text)] truncate">
                      {info.name}
                    </p>
                    <p className="text-xs font-medium text-[var(--vs-text-muted)] truncate">
                      {info.sub}
                    </p>
                  </div>
                </div>

                <span
                  className="shrink-0 rounded-lg bg-white/90 dark:bg-slate-900/85 border px-2.5 py-1 font-mono-tabular text-xs font-extrabold whitespace-nowrap"
                  style={{
                    borderColor: subj.borderVar,
                    color: subj.iconVar,
                  }}
                >
                  {count} {countWord}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
