import React, { useEffect, useState } from 'react';
import { Check, CheckSquare, Eye, FileText, Sparkles, Square, X } from 'lucide-react';
import { LessonItem, UiLanguage, UploadItem } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { runAiTask } from '../lib/aiRouter.ts';
import { PdfViewerModal } from './PdfViewerModal.tsx';

interface SchoolAdminViewProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  uploads: UploadItem[];
  lessons: LessonItem[];
  onToggleTeacherPick: (uploadId: string) => void;
  onModerate: (uploadId: string, decision: 'approve' | 'reject') => void;
}

interface AdminReviewResult {
  gradeFit: string;
  safety: string;
  duplicateCheck: string;
  recommendation: string;
  tierLabel: string;
}

export const SchoolAdminView: React.FC<SchoolAdminViewProps> = ({
  t,
  uiLanguage,
  uploads,
  lessons,
  onToggleTeacherPick,
  onModerate,
}) => {
  const [reviews, setReviews] = useState<Record<string, AdminReviewResult>>({});
  const [previewPdf, setPreviewPdf] = useState<{ title: string; fileUrl: string } | null>(null);
  const [remotePending, setRemotePending] = useState<Array<{
    id: string;
    title: string;
    grade: string;
    subject: string;
    language: string;
    author_name: string;
    size_kb: number;
    file_url: string | null;
    content_type: string;
    category: string;
  }>>([]);

  useEffect(() => {
    fetch('/api/admin/uploads')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { uploads?: typeof remotePending } | null) => {
        if (d?.uploads) setRemotePending(d.uploads);
      })
      .catch(() => undefined);
  }, []);

  const handleModerateRemote = async (id: string, decision: 'approve' | 'reject') => {
    try {
      const res = await fetch(`/api/admin/uploads/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision }),
      });
      if (res.ok) {
        setRemotePending((prev) => prev.filter((item) => item.id !== id));
        onModerate(id, decision);
      }
    } catch {
      // Ignore network errors
    }
  };

  const handleAiReview = async (item: UploadItem) => {
    const res = await runAiTask<{
      gradeFit: string;
      safety: string;
      duplicateCheck: string;
      recommendation: string;
    }>(
      'admin_review',
      uiLanguage,
      {
        title: item.title,
        sizeKb: item.sizeKb,
        grade: item.grade,
        existingTitles: lessons.map((l) => l.title),
      },
      false
    );
    setReviews((prev) => ({
      ...prev,
      [item.id]: { ...res.data, tierLabel: res.tierLabel },
    }));
  };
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
            {uploads.length + remotePending.length} {t.admin.pendingLabel} · {t.admin.showingQueueLabel}
          </span>
        </div>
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
                </div>

                <h2 className="mt-2 text-lg font-bold text-[#0F172A] dark:text-white leading-snug break-words">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  {item.authorName} · <span className="font-mono-tabular">{item.sizeKb} KB</span>
                </p>

                {reviews[item.id] && (
                  <div className="mt-2.5 rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] dark:bg-[#0F2922] dark:border-[#10B981]/50 p-3 text-xs space-y-1 text-[#064E3B] dark:text-emerald-100">
                    <p className="font-bold">{reviews[item.id].tierLabel}</p>
                    <p>
                      {reviews[item.id].gradeFit} · {reviews[item.id].safety} ·{' '}
                      {reviews[item.id].duplicateCheck}
                    </p>
                  </div>
                )}
              </div>

              {/* Right-aligned Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleAiReview(item)}
                  className="min-h-[48px] px-3.5 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#0F172A] dark:text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.aiExtras.adminAiReviewBtn}</span>
                </button>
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

      {/* Server PDF Queue (SQLite backend/data/vidyasetu.db) */}
      {remotePending.length > 0 && (
        <div className="space-y-3">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#059669]">
            Live Server Uploads (PDF & SQLite Queue)
          </p>
          {remotePending.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border-2 border-[#059669] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#ECFDF5] text-[#059669]">
                    {item.content_type.toUpperCase()}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#475569] dark:text-slate-300">
                    {item.grade} · {item.category}
                  </span>
                </div>
                <h2 className="mt-1.5 text-base font-black text-[#0F172A] dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs font-semibold text-[#64748B]">
                  {item.author_name} · {item.size_kb} KB
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {item.file_url && (
                  <button
                    type="button"
                    onClick={() => setPreviewPdf({ title: item.title, fileUrl: item.file_url! })}
                    className="min-h-[48px] px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview PDF</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void handleModerateRemote(item.id, 'approve')}
                  className="min-h-[48px] px-4 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{t.admin.approve}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleModerateRemote(item.id, 'reject')}
                  className="min-h-[48px] px-4 py-2 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{t.admin.reject}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {previewPdf && (
        <PdfViewerModal
          title={previewPdf.title}
          fileUrl={previewPdf.fileUrl}
          onClose={() => setPreviewPdf(null)}
        />
      )}

      <p className="text-xs text-[#64748B] dark:text-slate-400">{t.admin.footerNote}</p>
    </div>
  );
};
