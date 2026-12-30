import React from 'react';
import { ChevronLeft, Download, ExternalLink, FileText } from 'lucide-react';

interface PdfViewerModalProps {
  title: string;
  fileUrl: string;
  subtitle?: string;
  onClose: () => void;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  title,
  fileUrl,
  subtitle,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/75 flex items-center justify-center p-2 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[95dvh] rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b-2 border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 bg-[#FAF9F5] dark:bg-[#141923]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#ECFDF5] text-[#059669] border-2 border-[#059669] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>Back</span>
            </button>
            <div className="min-w-0">
              <p className="text-sm font-black text-[#0F172A] dark:text-white truncate flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="truncate">{title}</span>
              </p>
              {subtitle && (
                <p className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={fileUrl}
              download
              className="min-h-[42px] px-3 py-1.5 rounded-2xl bg-[#059669] text-white border-b-2 border-[#047857] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download PDF</span>
            </a>
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-3 py-1.5 rounded-2xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 text-xs font-extrabold text-[#334155] dark:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Open Tab</span>
            </a>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 dark:bg-slate-900 p-2 sm:p-4 flex items-center justify-center">
          <iframe
            src={fileUrl}
            title={title}
            className="w-full h-[80dvh] border-0 rounded-2xl bg-white"
          />
        </div>
      </div>
    </div>
  );
};
