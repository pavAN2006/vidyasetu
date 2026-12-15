import React from 'react';
import { Play, Star, Zap } from 'lucide-react';
import { ContentLanguage, GradeLevel, SubjectType, UiLanguage } from '../types.ts';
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
  onContinueLearning: () => void;
  onSelectClass: (grade: GradeLevel) => void;
  onSelectSubject: (subject: SubjectType) => void;
  onSelectLangFilter: (lang: ContentLanguage | 'all') => void;
  onToggleSmallest: () => void;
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
  onContinueLearning,
  onSelectClass,
  onSelectSubject,
  onSelectLangFilter,
  onToggleSmallest,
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

  const renderStepTiles = (className: string) => (
    <div className={className}>
      {[1, 2, 3, 4].map((num, idx) => (
        <button
          key={num}
          type="button"
          onClick={onContinueLearning}
          style={{ backgroundColor: STEP_TILE_COLORS[idx] }}
          className="w-[52px] h-[52px] rounded-xl text-[18px] font-bold text-[#0F172A] flex items-center justify-center cursor-pointer"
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

            {/* Progress Bar */}
            <div className="mt-3 h-1.5 w-full rounded-full bg-emerald-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Mobile Middle Row: 4 Step Tiles */}
            {renderStepTiles('flex md:hidden items-center gap-2.5 mt-4')}

            <button
              type="button"
              onClick={onContinueLearning}
              className="mt-4 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>{t.home.continueButton}</span>
            </button>
          </div>

          {/* Desktop Right Side: 4 Step Tiles */}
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
                  {t.home.subjects[sub].name}
                </p>
                <p className="text-xs font-medium text-[#475569] dark:text-slate-300 mt-0.5">
                  {t.home.subjects[sub].count}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
