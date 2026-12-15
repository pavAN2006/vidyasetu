import React from 'react';
import { Play, Star, Zap } from 'lucide-react';
import { ContentLanguage, GradeLevel, LessonItem, SubjectType, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { FilterBox } from './FilterBox.tsx';
import { SubjectIconSvg } from './Illustrations.tsx';

interface StudentHomeProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  stars: number;
  streakDays: number;
  continueStep: number;
  selectedClass: GradeLevel;
  selectedLangFilter: ContentLanguage | 'all';
  smallestOnly: boolean;
  lessons: LessonItem[];
  onContinueLearning: (step?: number) => void;
  onSelectClass: (grade: GradeLevel) => void;
  onSelectSubject: (subject: SubjectType) => void;
  onSelectLangFilter: (lang: ContentLanguage | 'all') => void;
  onToggleSmallest: () => void;
  onOpenLesson: (lesson: LessonItem) => void;
  onClearFilters: () => void;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];
const SUBJECTS: SubjectType[] = ['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi'];

const INACTIVE_CLASS_STYLES: Record<GradeLevel, string> = {
  'Class 1':
    'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]',
  'Class 2':
    'bg-[#FFF7ED] text-[#9A3412] border-[#FED7AA] dark:bg-[#2C211E] dark:text-slate-200 dark:border-[#475569]',
  'Class 3':
    'bg-[#FEFCE8] text-[#854D0E] border-[#FEF08A] dark:bg-[#2A251B] dark:text-slate-200 dark:border-[#475569]',
  'Class 4':
    'bg-[#F5F3FF] text-[#5B21B6] border-[#DDD6FE] dark:bg-[#231E32] dark:text-slate-200 dark:border-[#475569]',
  'Class 5':
    'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]',
};

const SUBJECT_CARD_STYLES: Record<SubjectType, string> = {
  Mathematics:
    'bg-[#EFF6FF] border-[1.5px] border-[#3B82F6] dark:bg-[#132238] dark:border-[#3B82F6]',
  EVS: 'bg-[#ECFDF5] border-[1.5px] border-[#10B981] dark:bg-[#0F2922] dark:border-[#10B981]',
  English:
    'bg-[#FFF7ED] border-[1.5px] border-[#F97316] dark:bg-[#2C1D18] dark:border-[#F97316]',
  Kannada:
    'bg-[#FFFBEB] border-[1.5px] border-[#F59E0B] dark:bg-[#292214] dark:border-[#F59E0B]',
  Hindi:
    'bg-[#F5F3FF] border-[1.5px] border-[#8B5CF6] dark:bg-[#231934] dark:border-[#8B5CF6]',
};

const STEP_TILE_COLORS = ['#D1FAE5', '#FDE68A', '#DBEAFE', '#EDE9FE'];

export const StudentHome: React.FC<StudentHomeProps> = ({
  t,
  uiLanguage,
  stars,
  streakDays,
  continueStep,
  selectedClass,
  selectedLangFilter,
  smallestOnly,
  lessons,
  onContinueLearning,
  onSelectClass,
  onSelectSubject,
  onSelectLangFilter,
  onToggleSmallest,
  onOpenLesson,
  onClearFilters,
}) => {
  const heroTitle =
    uiLanguage === 'kn'
      ? 'ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸೋಣ'
      : uiLanguage === 'hi'
      ? 'आम गिनें'
      : 'Count with mangoes';

  const heroMeta =
    uiLanguage === 'kn'
      ? `ತರಗತಿ 2 · ಗಣಿತ · ${continueStep}/4`
      : uiLanguage === 'hi'
      ? `कक्षा 2 · गणित · ${continueStep}/4`
      : `Class 2 · Mathematics · ${continueStep} / 4`;

  const progressPct = Math.min(100, Math.round((continueStep / 4) * 100));

  const getSubjectCount = (sub: SubjectType): number => {
    return lessons.filter((l) => {
      if (l.subject === sub) return true;
      if (sub === 'Kannada' && l.language === 'kn') return true;
      if (sub === 'Hindi' && l.language === 'hi') return true;
      return false;
    }).length;
  };

  const hasActiveFilter = selectedLangFilter !== 'all' || smallestOnly;
  const filteredLessons = hasActiveFilter
    ? lessons.filter((l) => {
        if (selectedLangFilter !== 'all' && l.language !== selectedLangFilter) return false;
        if (smallestOnly && l.sizeKb >= 100) return false;
        return true;
      })
    : [];

  const renderStepTiles = (className: string) => (
    <div className={className}>
      {[1, 2, 3, 4].map((num, idx) => (
        <button
          key={num}
          type="button"
          onClick={() => onContinueLearning(num)}
          aria-label={`${t.reader.stepLabel} ${num}`}
          style={{ backgroundColor: STEP_TILE_COLORS[idx] }}
          className={`w-[52px] h-[52px] rounded-xl text-[18px] font-bold text-[#0F172A] flex items-center justify-center cursor-pointer ${
            continueStep === num ? 'ring-2 ring-white' : ''
          }`}
        >
          {num}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* 1. Top-Left Intro Block */}
      <section>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.home.eyebrow}
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#0F172A] dark:text-white">
          {t.home.title}
        </h1>
        <p className="mt-1 text-[14px] text-[#475569] dark:text-slate-300">{t.home.subtitle}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] px-3 py-1.5 text-xs font-semibold whitespace-nowrap indic-safe">
            <Star className="w-3.5 h-3.5 shrink-0" />
            <span>
              {stars} {t.home.starsSuffix}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] px-3 py-1.5 text-xs font-semibold whitespace-nowrap indic-safe">
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>
              {streakDays}
              {t.home.streakSuffix}
            </span>
          </span>
        </div>
      </section>

      {/* 2. Continue Learning Hero Card */}
      <section className="rounded-2xl bg-[#064E3B] dark:bg-[#0B3B2E] p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              {t.home.continueEyebrow}
            </p>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-white">{heroTitle}</h2>
            <p className="mt-1 text-[13px] text-emerald-100">{heroMeta}</p>

            <div className="mt-3 h-1.5 w-full rounded-full bg-emerald-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-300 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {renderStepTiles('flex md:hidden items-center gap-2.5 mt-4')}

            <button
              type="button"
              onClick={() => onContinueLearning(continueStep)}
              className="mt-4 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>{t.home.continueButton}</span>
            </button>
          </div>

          {renderStepTiles('hidden md:grid grid-cols-2 gap-3 shrink-0')}
        </div>
      </section>

      {/* 3. Class Selector */}
      <section>
        <h2 className="text-sm font-bold text-[#0F172A] dark:text-white mb-3">
          {t.home.chooseClass}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {GRADES.map((grade) => {
            const active = selectedClass === grade;
            return (
              <button
                key={grade}
                type="button"
                onClick={() => onSelectClass(grade)}
                aria-pressed={active}
                className={`min-h-[48px] px-3 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border cursor-pointer transition-colors indic-safe ${
                  active
                    ? 'bg-[#064E3B] text-white border-[#064E3B] font-bold dark:bg-[#67E8F9] dark:text-[#0F172A] dark:border-[#67E8F9]'
                    : INACTIVE_CLASS_STYLES[grade]
                }`}
              >
                {t.home.classes[grade]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Filter Box */}
      <FilterBox
        t={t}
        selectedLanguage={selectedLangFilter}
        onSelectLanguage={onSelectLangFilter}
        smallestOnly={smallestOnly}
        onToggleSmallest={onToggleSmallest}
      />

      {/* 5. Explore Subjects */}
      <section>
        <h2 className="text-sm font-bold text-[#0F172A] dark:text-white mb-3">
          {t.home.exploreSubjects}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {SUBJECTS.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => onSelectSubject(sub)}
              className={`min-h-[116px] rounded-2xl p-4 text-left flex flex-col justify-between cursor-pointer transition-colors ${SUBJECT_CARD_STYLES[sub]}`}
            >
              <SubjectIconSvg subject={sub} />
              <div className="mt-3">
                <p className="text-sm font-bold text-[#0F172A] dark:text-white indic-safe">
                  {t.home.subjects[sub]}
                </p>
                <p className="text-xs font-medium text-[#475569] dark:text-slate-300 mt-0.5 font-mono-tabular">
                  {getSubjectCount(sub)} {t.home.lessonsWord}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Live Filtered Results when Filter Pills are active */}
      {hasActiveFilter && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#0F172A] dark:text-white">
              {t.home.matchingLessonsHeading} ({filteredLessons.length})
            </h2>
            <button
              type="button"
              onClick={onClearFilters}
              className="min-h-[40px] px-3 py-1 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-semibold cursor-pointer indic-safe"
            >
              {t.home.clearFilters}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLessons.map((lesson) => (
              <article
                key={lesson.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-semibold whitespace-nowrap indic-safe">
                      {t.contentLanguages[lesson.language]}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] text-[#475569] dark:text-slate-300 text-xs font-semibold whitespace-nowrap indic-safe">
                      {t.home.classes[lesson.grade]}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] text-[#475569] dark:text-slate-300 text-xs font-semibold font-mono-tabular whitespace-nowrap">
                      {lesson.sizeKb} KB
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                    {lesson.objective}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson)}
                    className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
                  >
                    <Play className="w-4 h-4 shrink-0" />
                    <span>{t.lessonList.openLesson}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
