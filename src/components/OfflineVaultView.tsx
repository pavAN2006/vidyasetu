import React from 'react';
import { Play, Trash2, WifiOff } from 'lucide-react';
import { LessonItem } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';

interface OfflineVaultViewProps {
  t: UiTranslation;
  savedLessons: LessonItem[];
  onOpenLesson: (lesson: LessonItem) => void;
  onRemoveSaved: (lessonId: string) => void;
}

export const OfflineVaultView: React.FC<OfflineVaultViewProps> = ({
  t,
  savedLessons,
  onOpenLesson,
  onRemoveSaved,
}) => {
  const totalKb = savedLessons.reduce((acc, item) => acc + item.sizeKb, 0);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.vault.eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.vault.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.vault.subtitle}</p>
      </div>

      {/* Full-width Amber Storage Banner */}
      <div className="rounded-2xl bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] dark:bg-[#292214] dark:text-[#FDE68A] dark:border-[#92400E]/50 p-4 flex items-center gap-2.5 text-sm font-bold">
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>
          {savedLessons.length} {t.vault.bannerSaved} ·{' '}
          <span className="font-mono-tabular">{totalKb} KB</span> {t.vault.bannerSizeSuffix}
        </span>
      </div>

      {/* Saved Lesson Rows */}
      {savedLessons.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-8 text-center">
          <p className="text-base font-bold text-[#0F172A] dark:text-white">
            {t.vault.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.vault.emptyBody}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                  {lesson.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  {t.home.classes[lesson.grade]} · {t.contentLanguages[lesson.language]} ·{' '}
                  <span className="font-mono-tabular">{lesson.sizeKb} KB</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenLesson(lesson)}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>{t.vault.openSaved}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRemoveSaved(lesson.id)}
                  aria-label={`${t.vault.removeSaved} ${lesson.title}`}
                  className="min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#64748B] dark:text-slate-300 hover:text-[#991B1B] hover:bg-[#FEE2E2] hover:border-[#FECACA] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap indic-safe"
                >
                  <Trash2 className="w-4 h-4 shrink-0" />
                  <span>{t.vault.removeSaved}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
