import React, { useEffect, useState } from 'react';
import { Bookmark, ExternalLink, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { KidGenre, LessonItem, LibraryBookItem, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { speakText, stopSpeaking } from '../lib/speech.ts';
import { runAiTask } from '../lib/aiRouter.ts';
import { KidBookCoverSvg, SetuOwlMascotSvg } from './KidIllustrations.tsx';

interface StoryPreviewPanelProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  book: LibraryBookItem | null;
  isBookmarked: boolean;
  onCloseMobile?: () => void;
  onOpenLocalLesson: (lesson: LessonItem) => void;
  onOpenWebBook: (book: LibraryBookItem) => void;
  onToggleBookmark: (bookId: string, title?: string) => void;
}

const GENRE_PILL_STYLES: Record<KidGenre, string> = {
  stories: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]',
  science: 'bg-[#E0F2FE] text-[#075985] border-[#0284C7]',
  math: 'bg-[#FCE7F3] text-[#9D174D] border-[#EC4899]',
  heroes: 'bg-[#EDE9FE] text-[#5B21B6] border-[#7C3AED]',
};

export const StoryPreviewPanel: React.FC<StoryPreviewPanelProps> = ({
  t,
  uiLanguage,
  book,
  isBookmarked,
  onCloseMobile,
  onOpenLocalLesson,
  onOpenWebBook,
  onToggleBookmark,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [simpleExplanation, setSimpleExplanation] = useState<{
    meaning: string;
    tierLabel: string;
  } | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setSimpleExplanation(null);
    stopSpeaking();
    setIsSpeaking(false);
    return () => stopSpeaking();
  }, [book?.id]);

  if (!book) {
    return (
      <div className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-6 text-center space-y-3">
        <SetuOwlMascotSvg className="w-20 h-20 mx-auto" />
        <p className="text-sm font-bold text-[#475569] dark:text-slate-300">
          {t.kidsUi.selectBookPrompt}
        </p>
      </div>
    );
  }

  const genre: KidGenre = book.genre || 'stories';
  const isLocal = book.source === 'local' && Boolean(book.localLesson);
  const langLabel =
    book.language === 'multi'
      ? t.library.multiLanguageLabel
      : t.contentLanguages[book.language];
  const gradeLabel =
    book.grades.length >= 5
      ? t.library.allClassesRange
      : book.grades.map((g) => t.home.classes[g]).join(', ');

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const lang = book.language === 'multi' ? uiLanguage : book.language;
    speakText(
      `${book.title}. ${book.description}`,
      lang,
      uiLanguage,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleExplainSimply = async () => {
    setIsExplaining(true);
    const res = await runAiTask<{ meaning: string }>(
      'glossary_define',
      uiLanguage,
      { word: book.title, context: book.description },
      false
    );
    setSimpleExplanation({
      meaning: res.data.meaning || book.description,
      tierLabel: res.tierLabel,
    });
    setIsExplaining(false);
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`px-3 py-1 rounded-full border-2 text-xs font-extrabold whitespace-nowrap indic-safe ${GENRE_PILL_STYLES[genre]}`}
        >
          {t.kidsUi.genres[genre]}
        </span>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t.library.closeDrawer}
            className="min-h-[40px] min-w-[40px] rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Large Cover Graphic */}
      {book.coverUrl && !imgFailed ? (
        <img
          src={book.coverUrl}
          alt={book.title}
          onError={() => setImgFailed(true)}
          className="w-full h-36 rounded-2xl object-cover border-2 border-[#E2E8F0] dark:border-slate-700"
        />
      ) : (
        <KidBookCoverSvg genre={genre} className="w-full h-32" />
      )}

      <div>
        <h2 className="text-lg font-black text-[#0F172A] dark:text-white leading-snug">
          {book.title}
        </h2>
        <p className="text-xs font-bold text-[#64748B] dark:text-slate-400 mt-0.5">
          {book.author} · {book.sourceLabel}
        </p>
      </div>

      {/* 3 Visual Mini-Badges */}
      <div className="flex flex-wrap gap-1.5 text-[11px] font-extrabold">
        <span className="px-2.5 py-1 rounded-xl bg-[#FAF9F5] dark:bg-[#141923] border border-[#E2E8F0] dark:border-slate-700">
          {gradeLabel}
        </span>
        <span className="px-2.5 py-1 rounded-xl bg-[#FAF9F5] dark:bg-[#141923] border border-[#E2E8F0] dark:border-slate-700 font-mono-tabular">
          {book.readMinutes || 3} {t.kidsUi.minRead}
        </span>
        <span className="px-2.5 py-1 rounded-xl bg-[#FAF9F5] dark:bg-[#141923] border border-[#E2E8F0] dark:border-slate-700 indic-safe">
          {langLabel}
        </span>
      </div>

      <p className="text-sm font-medium text-[#334155] dark:text-slate-200 leading-relaxed">
        {book.description}
      </p>

      {/* Listen + Explain Simply */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleListen}
          className={`min-h-[48px] px-3 py-2 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-transform indic-safe ${
            isSpeaking
              ? 'bg-[#059669] text-white border-[#047857]'
              : 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B] dark:bg-[#2E2514] dark:text-[#FDE68A]'
          }`}
        >
          {isSpeaking ? <VolumeX className="w-4 h-4 shrink-0" /> : <Volume2 className="w-4 h-4 shrink-0" />}
          <span>{isSpeaking ? t.reader.stop : t.reader.listen}</span>
        </button>

        <button
          type="button"
          disabled={isExplaining}
          onClick={() => void handleExplainSimply()}
          className="min-h-[48px] px-3 py-2 rounded-2xl border-2 border-b-4 border-[#7C3AED] bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#251B3A] dark:text-[#DDD6FE] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-transform indic-safe"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{isExplaining ? t.aiExtras.generatingLabel : t.kidsUi.explainSimply}</span>
        </button>
      </div>

      {simpleExplanation && (
        <div className="rounded-2xl border-2 border-[#C4B5FD] bg-[#EDE9FE] dark:bg-[#251B3A] p-3 text-xs space-y-1 text-[#4C1D95] dark:text-violet-100">
          <p className="font-black uppercase tracking-wider text-[10px]">
            {simpleExplanation.tierLabel}
          </p>
          <p className="font-semibold leading-relaxed">{simpleExplanation.meaning}</p>
        </div>
      )}

      {/* Bookmark + Unified In-App Open CTA */}
      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={() => onToggleBookmark(book.localLesson?.id || book.id, book.title)}
          className={`w-full min-h-[48px] px-4 py-2 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform indic-safe ${
            isBookmarked
              ? 'bg-[#ECFDF5] text-[#059669] border-[#059669] dark:bg-[#0F2B22] dark:text-[#6EE7B7]'
              : 'bg-[#FAF9F5] text-[#334155] border-[#CBD5E1] dark:bg-[#141923] dark:text-slate-200 dark:border-slate-700'
          }`}
        >
          <Bookmark className="w-4 h-4 shrink-0" />
          <span>{isBookmarked ? t.kidsUi.savedOnShelf : t.kidsUi.saveToShelf}</span>
        </button>

        {isLocal && book.localLesson ? (
          <button
            type="button"
            onClick={() =>
              book.contentType === 'pdf' && book.fileUrl
                ? onOpenWebBook(book)
                : onOpenLocalLesson(book.localLesson!)
            }
            className="w-full min-h-[52px] px-4 py-2.5 rounded-2xl bg-[#059669] border-2 border-[#047857] border-b-4 text-white text-sm font-black inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform indic-safe"
          >
            <Play className="w-4 h-4 shrink-0" />
            <span>
              {book.contentType === 'pdf'
                ? 'Read PDF'
                : `Read Book (${book.localLesson?.pages?.length || 6} pages)`}
            </span>
          </button>
        ) : book.localLesson ? (
          <>
            <button
              type="button"
              onClick={() =>
                book.contentType === 'pdf' && book.fileUrl
                  ? onOpenWebBook(book)
                  : onOpenLocalLesson(book.localLesson!)
              }
              className="w-full min-h-[52px] px-4 py-2.5 rounded-2xl bg-[#059669] border-2 border-[#047857] border-b-4 text-white text-sm font-black inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform indic-safe"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>Read Book ({book.localLesson.pages?.length || 6} pages)</span>
            </button>
            {book.officialPortalUrl && (
              <a
                href={book.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[38px] px-3 py-1 rounded-xl text-xs font-bold text-[#64748B] dark:text-slate-400 hover:text-[#059669] inline-flex items-center justify-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>Official Portal ↗</span>
              </a>
            )}
          </>
        ) : book.textUrl || book.iaId ? (
          <button
            type="button"
            onClick={() => onOpenWebBook(book)}
            className="w-full min-h-[52px] px-4 py-2.5 rounded-2xl bg-[#059669] border-2 border-[#047857] border-b-4 text-white text-sm font-black inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform indic-safe"
          >
            <Play className="w-4 h-4 shrink-0" />
            <span>{book.iaId ? 'Open Illustrated Book' : 'Read Full Book'}</span>
          </button>
        ) : (
          <a
            href={book.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-4 py-2.5 rounded-2xl bg-[#059669] border-2 border-[#047857] border-b-4 text-white text-sm font-black inline-flex items-center justify-center gap-2 active:scale-95 transition-transform indic-safe"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>{t.kidsUi.readOnline}</span>
          </a>
        )}
      </div>
    </div>
  );
};
