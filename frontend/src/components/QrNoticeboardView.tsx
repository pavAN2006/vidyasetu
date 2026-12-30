import React from 'react';
import { ChevronLeft, Printer } from 'lucide-react';
import { LessonItem } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { QrCodeSvg } from './Illustrations.tsx';

interface QrNoticeboardViewProps {
  t: UiTranslation;
  lesson: LessonItem;
  onBackToLesson: () => void;
}

export const QrNoticeboardView: React.FC<QrNoticeboardViewProps> = ({
  t,
  lesson,
  onBackToLesson,
}) => {
  const lanAddress = `vidyasetu.local/l/${lesson.id}`;

  return (
    <div className="space-y-6">
      {/* Top Toolbar (Hidden when printing) */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBackToLesson}
          className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>{t.qr.backToLesson}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>{t.qr.printCard}</span>
        </button>
      </div>

      {/* Centered Crisp White Printable Card */}
      <div className="print-card-container max-w-md mx-auto bg-white text-[#0F172A] border-2 border-slate-300 rounded-2xl p-5 sm:p-8 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B]">
          {t.qr.eyebrow}
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#0F172A] leading-snug break-words">
          {lesson.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-slate-100 text-[#334155] text-xs font-semibold indic-safe">
            {t.home.classes[lesson.grade]} · {t.home.subjects[lesson.subject]}
          </span>
          <span className="px-3 py-1 rounded-lg bg-[#E6F4EE] text-[#064E3B] text-xs font-semibold indic-safe">
            {t.contentLanguages[lesson.language]}
          </span>
        </div>

        <div className="my-6 inline-block rounded-xl border border-slate-200 p-3 bg-white">
          <QrCodeSvg value={`http://${lanAddress}`} size={180} />
        </div>

        <p className="text-sm font-bold text-[#0F172A] leading-snug">
          {t.qr.instruction}
        </p>

        <p className="mt-2 inline-block max-w-full break-all px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs font-bold font-mono-tabular text-[#064E3B]">
          {lanAddress}
        </p>

        <p className="mt-3 text-xs text-[#64748B]">{t.qr.caption}</p>
      </div>
    </div>
  );
};
