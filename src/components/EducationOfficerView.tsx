import React from 'react';
import { UiTranslation } from '../i18n/translations.ts';

interface EducationOfficerViewProps {
  t: UiTranslation;
}

const COMPLETION_ROWS = [
  { grade: 'Class 1' as const, pct: 62 },
  { grade: 'Class 2' as const, pct: 81 },
  { grade: 'Class 3' as const, pct: 76 },
  { grade: 'Class 4' as const, pct: 71 },
  { grade: 'Class 5' as const, pct: 80 },
];

const LANGUAGE_ROWS = [
  { label: 'English', pct: 24, color: '#2563EB' },
  { label: 'ಕನ್ನಡ', pct: 54, color: '#059669' },
  { label: 'हिन्दी', pct: 22, color: '#7C3AED' },
];

export const EducationOfficerView: React.FC<EducationOfficerViewProps> = ({ t }) => {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.officer.eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.officer.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.officer.subtitle}</p>
      </div>

      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
          <p className="text-[32px] font-bold text-[#0F172A] dark:text-white font-mono-tabular leading-none">
            482
          </p>
          <p className="mt-2 text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.officer.kpiLearners}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
          <p className="text-[32px] font-bold text-[#0F172A] dark:text-white font-mono-tabular leading-none">
            74%
          </p>
          <p className="mt-2 text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.officer.kpiCompletion}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
          <p className="text-[32px] font-bold text-[#0F172A] dark:text-white font-mono-tabular leading-none">
            12
          </p>
          <p className="mt-2 text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.officer.kpiSchools}
          </p>
        </div>
      </div>

      {/* 2-Column Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Card: Activity completion */}
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
              {t.officer.completionTitle}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {t.officer.completionSub}
            </p>
          </div>

          <div className="space-y-3">
            {COMPLETION_ROWS.map((row) => (
              <div key={row.grade} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#334155] dark:text-slate-200">
                    {t.home.classes[row.grade]}
                  </span>
                  <span className="text-[#0F172A] dark:text-white font-mono-tabular">
                    {row.pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#334155] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2563EB]"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: Lesson language usage */}
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
              {t.officer.languageUsageTitle}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {t.officer.languageUsageSub}
            </p>
          </div>

          <div className="space-y-3.5">
            {LANGUAGE_ROWS.map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#334155] dark:text-slate-200 indic-safe">
                    {row.label}
                  </span>
                  <span className="text-[#0F172A] dark:text-white font-mono-tabular">
                    {row.pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#334155] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-[#64748B] dark:text-slate-400">{t.officer.footerNote}</p>
    </div>
  );
};
