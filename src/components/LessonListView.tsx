import React from 'react';
import { ChevronLeft, Play, Star } from 'lucide-react';
import { ContentLanguage, GradeLevel, LessonItem, SubjectType } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { FilterBox } from './FilterBox.tsx';

interface LessonListViewProps {
  t: UiTranslation;
  lessons: LessonItem[];
  selectedClass: GradeLevel | 'ALL';
  selectedSubject: SubjectType | null;
  selectedLangFilter: ContentLanguage | 'all';
  smallestOnly: boolean;
  onSelectClass: (grade: GradeLevel | 'ALL') => void;
  onClearSubject: () => void;
  onSelectLangFilter: (lang: ContentLanguage | 'all') => void;
  onToggleSmallest: () => void;
  onBackToLearn: () => void;
  onOpenLesson: (lesson: LessonItem) => void;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

export const LessonListView: React.FC<LessonListViewProps> = ({
  t,
  lessons,
  selectedClass,
  selectedSubject,
  selectedLangFilter,
  smallestOnly,
  onSelectClass,
  onClearSubject,
  onSelectLangFilter,
  onToggleSmallest,
  onBackToLearn,
  onOpenLesson,
}) => {
  const filteredLessons = lessons.filter((lesson) => {
    if (selectedClass !== 'ALL' && lesson.grade !== selectedClass) {
      return false;
    }
    if (selectedSubject) {
      const matchesSubject =
        lesson.subject === selectedSubject ||
        (selectedSubject === 'English' && lesson.language === 'en') ||
        (selectedSubject === 'Kannada' && lesson.language === 'kn') ||
        (selectedSubject === 'Hindi' && lesson.language === 'hi');
      if (!matchesSubject) return false;
    }
    if (selectedLangFilter !== 'all' && lesson.language !== selectedLangFilter) {
      return false;
    }
    if (smallestOnly && lesson.sizeKb >= 100) {
      return false;
    }
    return true;
  });

  const classLabel =
    selectedClass === 'ALL'
      ? t.lessonList.allClassesLabel
      : t.home.classes[selectedClass].toUpperCase();
  const rightEyebrow = selectedSubject
    ? t.home.subjects[selectedSubject].name.toUpperCase()
    : t.lessonList.sampleLessonsSuffix;

  return (
    <div className="space-y-5">
      {/* Back to Learn Pill */}
      <div>
        <button
          type="button"
          onClick={onBackToLearn}
          className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>{t.lessonList.backToLearn}</span>
        </button>
      </div>

      {/* Header */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {classLabel} / {rightEyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.lessonList.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.lessonList.subtitle}</p>
      </div>

      {/* Quick Class Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectClass('ALL')}
          aria-pressed={selectedClass === 'ALL'}
          className={`min-h-[48px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border cursor-pointer indic-safe ${
            selectedClass === 'ALL'
              ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A] dark:border-[#67E8F9]'
              : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#111827] dark:text-slate-200 dark:border-[#334155]'
          }`}
        >
          {t.home.filterAll}
        </button>
        {GRADES.map((grade) => {
          const active = selectedClass === grade;
          return (
            <button
              key={grade}
              type="button"
              onClick={() => onSelectClass(grade)}
              aria-pressed={active}
              className={`min-h-[48px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border cursor-pointer indic-safe ${
                active
                  ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A] dark:border-[#67E8F9]'
                  : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#111827] dark:text-slate-200 dark:border-[#334155]'
              }`}
            >
              {t.home.classes[grade]}
            </button>
          );
        })}
        {selectedSubject && (
          <button
            type="button"
            onClick={onClearSubject}
            className="min-h-[48px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border border-[#A7F3D0] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40 cursor-pointer indic-safe"
          >
            {t.home.subjects[selectedSubject].name} ×
          </button>
        )}
      </div>

      {/* Filter Box */}
      <FilterBox
        t={t}
        selectedLanguage={selectedLangFilter}
        onSelectLanguage={onSelectLangFilter}
        smallestOnly={smallestOnly}
        onToggleSmallest={onToggleSmallest}
      />

      {/* Lesson Grid */}
      {filteredLessons.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-8 text-center">
          <p className="text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.lessonList.emptyState}
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectClass('ALL');
              onClearSubject();
              onSelectLangFilter('all');
            }}
            className="mt-4 min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] font-semibold text-sm cursor-pointer indic-safe"
          >
            {t.lessonList.resetFilter}
          </button>
        </div>
      ) : (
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
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] text-[#475569] dark:text-slate-300 text-xs font-semibold font-mono-tabular whitespace-nowrap">
                    {lesson.sizeKb} KB
                  </span>
                  {lesson.isTeacherPick && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-semibold whitespace-nowrap indic-safe">
                      <Star className="w-3 h-3 shrink-0" />
                      <span>{t.lessonList.teacherPick}</span>
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                  {lesson.title}
                </h2>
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
      )}
    </div>
  );
};
