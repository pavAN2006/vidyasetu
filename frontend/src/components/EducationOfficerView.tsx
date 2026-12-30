import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ClusterAnalytics, GradeLevel, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { runAiTask } from '../lib/aiRouter.ts';

interface EducationOfficerViewProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  analytics: ClusterAnalytics;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

export const EducationOfficerView: React.FC<EducationOfficerViewProps> = ({
  t,
  uiLanguage,
  analytics,
}) => {
  const [actionPlan, setActionPlan] = useState<{
    headline: string;
    actions: string[];
    tierLabel: string;
  } | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState<{
    publishedCount: number;
    completionsCount: number;
    starsTotal: number;
  } | null>(null);

  useEffect(() => {
    fetch('/api/officer/metrics')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { publishedCount?: number; completionsCount?: number; starsTotal?: number } | null) => {
        if (d) {
          setLiveMetrics({
            publishedCount: d.publishedCount || 0,
            completionsCount: d.completionsCount || 0,
            starsTotal: d.starsTotal || 0,
          });
        }
      })
      .catch(() => undefined);
  }, []);

  const handleGeneratePlan = async () => {
    setIsBusy(true);
    const res = await runAiTask<{ headline: string; actions: string[] }>(
      'cluster_action_plan',
      uiLanguage,
      { analytics },
      false
    );
    setActionPlan({ ...res.data, tierLabel: res.tierLabel });
    setIsBusy(false);
  };
  const classRows = GRADES.map((grade) => {
    const stat = analytics.classStats[grade];
    const pct = stat.started > 0 ? Math.min(100, Math.round((stat.completed / stat.started) * 100)) : 0;
    return { grade, pct };
  });

  const totals = GRADES.reduce(
    (acc, grade) => {
      acc.started += analytics.classStats[grade].started;
      acc.completed += analytics.classStats[grade].completed;
      return acc;
    },
    { started: 0, completed: 0 }
  );

  const overallCompletionPct =
    totals.started > 0 ? Math.min(100, Math.round((totals.completed / totals.started) * 100)) : 0;

  const langTotal =
    analytics.languageOpens.en + analytics.languageOpens.kn + analytics.languageOpens.hi;
  const enPct = langTotal > 0 ? Math.round((analytics.languageOpens.en / langTotal) * 100) : 0;
  const knPct = langTotal > 0 ? Math.round((analytics.languageOpens.kn / langTotal) * 100) : 0;
  const hiPct = langTotal > 0 ? Math.max(0, 100 - enPct - knPct) : 0;

  const languageRows = [
    { label: 'English', pct: enPct, color: '#2563EB' },
    { label: 'ಕನ್ನಡ', pct: knPct, color: '#059669' },
    { label: 'हिन्दी', pct: hiPct, color: '#7C3AED' },
  ];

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
            {analytics.activeLearners}
          </p>
          <p className="mt-2 text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.officer.kpiLearners}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
          <p className="text-[32px] font-bold text-[#0F172A] dark:text-white font-mono-tabular leading-none">
            {overallCompletionPct}%
          </p>
          <p className="mt-2 text-sm font-semibold text-[#475569] dark:text-slate-300">
            {t.officer.kpiCompletion}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
          <p className="text-[32px] font-bold text-[#0F172A] dark:text-white font-mono-tabular leading-none">
            {analytics.schoolsSynced}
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
            {classRows.map((row) => (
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
                    className="h-full rounded-full bg-[#2563EB] transition-all"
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
            {languageRows.map((row) => (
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
                    className="h-full rounded-full transition-all"
                    style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7-Day Cluster Action Plan */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
            {t.aiExtras.officerPlanTitle}
          </h2>
          <button
            type="button"
            disabled={isBusy}
            onClick={() => void handleGeneratePlan()}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 indic-safe"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isBusy ? t.aiExtras.generatingLabel : t.aiExtras.officerPlanBtn}</span>
          </button>
        </div>

        {actionPlan && (
          <div className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] dark:bg-[#0F2922] dark:border-[#10B981]/50 p-4 space-y-2 text-sm text-[#064E3B] dark:text-emerald-100">
            <p className="text-[11px] font-bold uppercase tracking-wider">{actionPlan.tierLabel}</p>
            <p className="font-bold">{actionPlan.headline}</p>
            <ul className="list-disc pl-5 space-y-1 text-xs leading-[1.6]">
              {actionPlan.actions.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-xs text-[#64748B] dark:text-slate-400">
        {t.officer.footerNote}
        {liveMetrics
          ? ` · Live SQLite: ${liveMetrics.publishedCount} published · ${liveMetrics.completionsCount} completions · ${liveMetrics.starsTotal} stars`
          : ''}
      </p>
    </div>
  );
};
