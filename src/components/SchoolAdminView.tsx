import React from 'react';
import { Check, CheckSquare, FileText, Square, X } from 'lucide-react';
import { UploadItem } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';

interface SchoolAdminViewProps {
  t: UiTranslation;
  isOffline: boolean;
  uploads: UploadItem[];
  onToggleTeacherPick: (uploadId: string) => void;
  onModerate: (uploadId: string, decision: 'approve' | 'reject') => void;
}

export const SchoolAdminView: React.FC<SchoolAdminViewProps> = ({
  t,
  isOffline,
  uploads,
  onToggleTeacherPick,
  onModerate,
}) => {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.admin.eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.admin.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.admin.subtitle}</p>
      </div>

      {/* Mint Status Banner */}
      <div className="rounded-2xl bg-[#E6F4EE] text-[#064E3B] border border-[#A7F3D0] dark:bg-[#0F2922] dark:text-[#6EE7B7] dark:border-[#10B981]/50 p-4 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 shrink-0" />
          <span>
            {uploads.length} {t.admin.pendingLabel} · {t.admin.showingQueueLabel}
          </span>
        </div>
        {isOffline && (
          <span className="text-xs font-semibold text-[#92400E] bg-[#FEF3C7] px-2.5 py-1 rounded-lg">
            {t.admin.offlineNotice}
          </span>
        )}
      </div>

      {/* Review Cards */}
      {uploads.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-8 text-center text-sm font-semibold text-[#475569] dark:text-slate-300">
          {t.admin.emptyQueue}
        </div>
      ) : (
        <div className="space-y-3">
          {uploads.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-semibold indic-safe">
                    {t.contentLanguages[item.language]}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] text-[#475569] dark:text-slate-300 text-xs font-semibold indic-safe">
                    {t.home.classes[item.grade]} · {t.home.subjects[item.subject]}
                  </span>
                  {item.status === 'queued_offline' && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] text-xs font-bold indic-safe">
                      {t.admin.queuedOfflineBadge}
                    </span>
                  )}
                  {item.queuedAction === 'approve' && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#065F46] border border-[#A7F3D0] text-xs font-bold indic-safe">
                      {t.admin.approvalQueued}
                    </span>
                  )}
                  {item.queuedAction === 'reject' && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] text-xs font-bold indic-safe">
                      {t.admin.rejectionQueued}
                    </span>
                  )}
                </div>

                <h2 className="mt-2 text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  {item.authorName} · <span className="font-mono-tabular">{item.sizeKb} KB</span>
                </p>
              </div>

              {/* Right-aligned Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleTeacherPick(item.id)}
                  aria-pressed={item.isTeacherPick}
                  className={`min-h-[48px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 border whitespace-nowrap cursor-pointer indic-safe ${
                    item.isTeacherPick
                      ? 'bg-[#E6F4EE] text-[#064E3B] border-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]'
                      : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                  }`}
                >
                  {item.isTeacherPick ? (
                    <CheckSquare className="w-4 h-4 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 shrink-0" />
                  )}
                  <span>{t.admin.teacherPick}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onModerate(item.id, 'approve')}
                  className="min-h-[48px] px-4 py-2 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.admin.approve}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onModerate(item.id, 'reject')}
                  className="min-h-[48px] px-4 py-2 rounded-xl bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA] dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
                >
                  <X className="w-4 h-4 shrink-0" />
                  <span>{t.admin.reject}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-[#64748B] dark:text-slate-400">{t.admin.footerNote}</p>
    </div>
  );
};
