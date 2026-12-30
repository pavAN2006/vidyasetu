import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { LessonItem, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { speakText, stopSpeaking } from '../lib/speech.ts';
import { runAiTask } from '../lib/aiRouter.ts';

interface BookReaderProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  lesson: LessonItem;
  isLoadingPages?: boolean;
  loadError?: string | null;
  onRetryLoad?: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (bookId: string, title?: string) => void;
  onClose: () => void;
  onOpenQr: (lesson: LessonItem) => void;
}

type FontScale = 'base' | 'lg' | 'xl';

export const BookReader: React.FC<BookReaderProps> = ({
  t,
  uiLanguage,
  lesson,
  isLoadingPages = false,
  loadError = null,
  onRetryLoad,
  isBookmarked,
  onToggleBookmark,
  onClose,
  onOpenQr,
}) => {
  const [pageIdx, setPageIdx] = useState(0);
  const [fontScale, setFontScale] = useState<FontScale>('base');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [glossary, setGlossary] = useState<{
    word: string;
    meaning: string;
    tierLabel: string;
  } | null>(null);

  const pages =
    Array.isArray(lesson.pages) && lesson.pages.length > 0 ? lesson.pages : [lesson.bodyText];
  const totalPages = pages.length;
  const safePageIdx = Math.min(pageIdx, Math.max(0, totalPages - 1));
  const currentPageText = pages[safePageIdx] || lesson.bodyText;

  useEffect(() => {
    setPageIdx(0);
    setGlossary(null);
    stopSpeaking();
    setIsSpeaking(false);
    return () => stopSpeaking();
  }, [lesson.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setPageIdx((p) => Math.min(totalPages - 1, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setPageIdx((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [totalPages]);

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, [safePageIdx]);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = safePageIdx === 0 ? `${lesson.title}. ${currentPageText}` : currentPageText;
    speakText(
      text,
      lesson.language,
      uiLanguage,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleWordTap = async (raw: string) => {
    const clean = raw.replace(/^[“”"'.,!?()—:]+|[“”"'.,!?()—:]+$/g, '').trim();
    if (!clean) return;
    const res = await runAiTask<{ word: string; meaning: string }>(
      'glossary_define',
      uiLanguage,
      { word: clean, lessonTitle: lesson.title },
      false
    );
    setGlossary({
      word: clean,
      meaning: res.data.meaning,
      tierLabel: res.tierLabel,
    });
  };

  const textSizeClass =
    fontScale === 'base'
      ? 'text-base sm:text-lg'
      : fontScale === 'lg'
      ? 'text-lg sm:text-xl'
      : 'text-xl sm:text-2xl';

  const progressPct = totalPages > 0 ? Math.round(((safePageIdx + 1) / totalPages) * 100) : 100;
  const paragraphs = currentPageText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="min-h-[85vh] flex flex-col gap-5 pb-6">
      {/* TOP BAR */}
      <header className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#ECFDF5] text-[#059669] border-2 border-[#059669] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap indic-safe"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>Back to Library</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black text-[#0F172A] dark:text-white truncate">
              {lesson.title}
            </h1>
            <p className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 truncate">
              {lesson.authorName} · {t.contentLanguages[lesson.language]} · Page {safePageIdx + 1}{' '}
              of {totalPages}
            </p>
          </div>
        </div>

        {/* Controls: Font size, Listen, Bookmark, Download PDF (if PDF), Print QR */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div
            className="inline-flex rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 p-0.5 bg-[#FAF9F5] dark:bg-[#141923]"
            role="group"
            aria-label={t.reader.fontSizeAria}
          >
            {(
              [
                { id: 'base', label: 'A' },
                { id: 'lg', label: 'A+' },
                { id: 'xl', label: 'A++' },
              ] as Array<{ id: FontScale; label: string }>
            ).map((sz) => (
              <button
                key={sz.id}
                type="button"
                onClick={() => setFontScale(sz.id)}
                className={`min-h-[38px] px-2.5 rounded-xl text-xs font-black cursor-pointer ${
                  fontScale === sz.id
                    ? 'bg-[#059669] text-white'
                    : 'text-[#475569] dark:text-slate-300'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleSpeech}
            className={`min-h-[44px] px-3 py-1.5 rounded-2xl border-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap indic-safe ${
              isSpeaking
                ? 'bg-[#059669] text-white border-[#047857]'
                : 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B] dark:bg-[#2E2514] dark:text-[#FDE68A]'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSpeaking ? t.reader.stop : t.reader.listen}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(lesson.id, lesson.title)}
            className={`min-h-[44px] px-3 py-1.5 rounded-2xl border-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap indic-safe ${
              isBookmarked
                ? 'bg-[#ECFDF5] text-[#059669] border-[#059669]'
                : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#141923] dark:text-slate-200 dark:border-slate-700'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{isBookmarked ? t.reader.savedOffline : t.reader.saveOffline}</span>
          </button>

          {lesson.contentType === 'pdf' && lesson.fileUrl && (
            <a
              href={lesson.fileUrl}
              download
              className="min-h-[44px] px-3 py-1.5 rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] text-xs font-extrabold text-[#059669] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenQr(lesson)}
            className="min-h-[44px] px-3 py-1.5 rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#141923] text-xs font-extrabold text-[#334155] dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>QR</span>
          </button>
        </div>
      </header>

      {/* CENTER BOOK PAGE CANVAS (No quiz sidebar!) */}
      <article className="max-w-3xl w-full mx-auto flex-1 rounded-3xl bg-[#FFFDF7] dark:bg-[#1A1F2B] border-2 border-amber-200/90 dark:border-slate-700 border-b-4 shadow-sm px-4 py-6 sm:px-8 sm:py-8 flex flex-col justify-between gap-6 min-w-0">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-amber-200/70 dark:border-slate-700/80 text-xs font-extrabold uppercase tracking-wider text-[#92400E] dark:text-amber-300">
            <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">{safePageIdx === 0 ? lesson.sectionHeading : lesson.title}</span>
            </span>
            <span className="font-mono-tabular shrink-0">
              Page {safePageIdx + 1} / {totalPages}
            </span>
          </div>

          {isLoadingPages ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-full border-4 border-[#ECFDF5] border-t-[#059669] animate-spin" />
              <p className="text-base font-bold text-[#334155] dark:text-slate-200">
                Opening book pages...
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Fetching full book text and splitting into readable pages.
              </p>
            </div>
          ) : loadError ? (
            <div className="py-12 px-4 text-center space-y-4">
              <p className="text-base font-black text-[#92400E] dark:text-[#FDE68A]">
                Could not load book pages
              </p>
              <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 max-w-md mx-auto">
                {loadError}
              </p>
              {onRetryLoad && (
                <button
                  type="button"
                  onClick={onRetryLoad}
                  className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-xs font-black inline-flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          ) : (
            <div
              className={`space-y-5 leading-relaxed break-words text-[#1E293B] dark:text-slate-100 ${
                lesson.language === 'en' ? 'font-serif' : 'indic-safe'
              } ${textSizeClass}`}
            >
              {paragraphs.map((para, pIdx) => (
                <p key={pIdx}>
                  {para.split(/(\s+)/).map((tok, tIdx) =>
                    /^\s+$/.test(tok) ? (
                      <span key={tIdx}>{tok}</span>
                    ) : (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={() => void handleWordTap(tok)}
                        className="inline hover:bg-[#FEF3C7] dark:hover:bg-[#2E2514] rounded px-0.5 cursor-pointer text-left transition-colors"
                      >
                        {tok}
                      </button>
                    )
                  )}
                </p>
              ))}
            </div>
          )}

          {glossary && (
            <div className="rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] dark:bg-[#0F2B22] p-3.5 text-xs space-y-1 text-[#065F46] dark:text-emerald-100">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black">
                  {glossary.word} · {glossary.tierLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setGlossary(null)}
                  className="p-1 rounded-lg cursor-pointer"
                  aria-label={t.library.closeDrawer}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-semibold leading-relaxed">{glossary.meaning}</p>
            </div>
          )}
        </div>

        <p className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 pt-2 border-t border-amber-100 dark:border-slate-800">
          {t.aiExtras.glossaryHint} · Use ← / → arrow keys to turn pages.
        </p>
      </article>

      {/* BOTTOM PAGE-FLIP CONTROLS */}
      <footer className="max-w-3xl w-full mx-auto rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 px-3 sm:px-4 py-3 space-y-2.5 sticky bottom-2 z-20">
        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-[#059669] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={safePageIdx <= 0}
            onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
            className="min-h-[48px] px-3 sm:px-4 py-2 rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#141923] text-xs sm:text-sm font-black text-[#0F172A] dark:text-white inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Prev</span>
            <span className="hidden sm:inline">Previous Page</span>
          </button>

          <span className="text-xs sm:text-sm font-black text-[#059669] dark:text-[#6EE7B7] font-mono-tabular whitespace-nowrap">
            Page {safePageIdx + 1} of {totalPages}
          </span>

          <button
            type="button"
            disabled={safePageIdx >= totalPages - 1}
            onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
            className="min-h-[48px] px-3 sm:px-4 py-2 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-xs sm:text-sm font-black inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <span className="sm:hidden">Next</span>
            <span className="hidden sm:inline">Next Page</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </footer>
    </div>
  );
};
