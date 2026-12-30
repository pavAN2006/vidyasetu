import React from 'react';
import { Bookmark, ChevronLeft, ExternalLink } from 'lucide-react';
import { LibraryBookItem } from '../types.ts';

interface ArchiveReaderModalProps {
  book: LibraryBookItem;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onBack: () => void;
}

export const ArchiveReaderModal: React.FC<ArchiveReaderModalProps> = ({
  book,
  isBookmarked,
  onToggleBookmark,
  onBack,
}) => {
  const archiveDetailsUrl = `https://archive.org/details/${book.iaId}`;
  const embedUrl = `https://archive.org/embed/${book.iaId}`;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FAF9F5] dark:bg-[#141923] no-print">
      {/* Top Bar */}
      <div className="bg-white dark:bg-[#1B2230] border-b-2 border-slate-200 dark:border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#ECFDF5] text-[#059669] border-2 border-[#059669] text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>Back to Library</span>
        </button>

        <h1 className="text-sm sm:text-base font-black text-[#0F172A] dark:text-white truncate max-w-[40vw]">
          {book.title}
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`min-h-[44px] px-3.5 py-2 rounded-2xl border-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap ${
              isBookmarked
                ? 'bg-[#ECFDF5] text-[#059669] border-[#059669]'
                : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#141923] dark:text-slate-200 dark:border-slate-700'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <a
            href={archiveDetailsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#FEF3C7] text-[#92400E] border-2 border-[#F59E0B] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Open Source ↗</span>
          </a>
        </div>
      </div>

      {/* Reader Body */}
      <div className="flex-1 min-h-0 p-2 sm:p-5 flex items-center justify-center">
        <iframe
          src={embedUrl}
          className="w-full h-[80dvh] border-0 rounded-2xl bg-white"
          allowFullScreen
          title={`Internet Archive BookReader: ${book.title}`}
        />
      </div>
    </div>
  );
};
