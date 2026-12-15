import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GradeLevel, LessonItem, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { speakText, stopSpeaking } from '../lib/speech.ts';
import { downloadOfflineLessonHtml } from '../lib/exportOfflineHtml.ts';
import { LessonVisualCards } from './Illustrations.tsx';

interface LessonReaderProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  lesson: LessonItem;
  initialStep?: number;
  isSaved: boolean;
  onToggleSave: (lessonId: string) => void;
  onClose: () => void;
  onOpenQr: (lesson: LessonItem) => void;
  onStepProgress?: (step: number) => void;
  onCompleteQuiz: (lessonId: string, grade: GradeLevel) => void;
  onBackToLearn: () => void;
}

type FontScale = 'base' | 'lg' | 'xl';

export const LessonReader: React.FC<LessonReaderProps> = ({
  t,
  uiLanguage,
  lesson,
  initialStep = 2,
  isSaved,
  onToggleSave,
  onClose,
  onOpenQr,
  onStepProgress,
  onCompleteQuiz,
  onBackToLearn,
}) => {
  const [fontScale, setFontScale] = useState<FontScale>('base');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceMissingNote, setVoiceMissingNote] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [correctBanner, setCorrectBanner] = useState<string | null>(null);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  useEffect(() => {
    const startAtSecondQuestion = initialStep >= 4 && lesson.quiz.length > 1;
    setQuizIndex(startAtSecondQuestion ? 1 : 0);
    setQuizFinished(false);
    setWrongOption(null);
    setCorrectBanner(null);
    setDownloadNote(null);
    setVoiceMissingNote(false);
    stopSpeaking();
    setIsSpeaking(false);
    return () => {
      stopSpeaking();
    };
  }, [lesson.id, initialStep, lesson.quiz.length]);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      setVoiceMissingNote(false);
      return;
    }
    const textToRead = `${lesson.title}. ${lesson.sectionHeading}. ${lesson.bodyText} ${lesson.summaryText}`;
    const result = speakText(
      textToRead,
      lesson.language,
      uiLanguage,
      () => setIsSpeaking(true),
      () => {
        setIsSpeaking(false);
        setVoiceMissingNote(false);
      }
    );
    setVoiceMissingNote(!result.hasMatchingVoice);
  };

  const handleDownloadHtml = () => {
    const kb = downloadOfflineLessonHtml(lesson);
    setDownloadNote(`${t.reader.downloadedPrefix} ${lesson.slug}.html (${kb} KB)`);
  };

  const currentQuestion = lesson.quiz[quizIndex];
  const currentStep = quizFinished ? 4 : quizIndex === 0 ? Math.max(2, initialStep) : 3;
  const progressPct = Math.min(100, Math.round((currentStep / 4) * 100));

  const bodySizeClass =
    fontScale === 'base'
      ? 'text-[16px]'
      : fontScale === 'lg'
      ? 'text-[20px]'
      : 'text-[24px]';

  const handleSelectOption = (option: string) => {
    if (!currentQuestion) return;
    if (option === currentQuestion.correctAnswer) {
      setWrongOption(null);
      setCorrectBanner(currentQuestion.explanation);
      if (quizIndex + 1 < lesson.quiz.length) {
        setQuizIndex((prev) => prev + 1);
        onStepProgress?.(3);
      } else {
        setQuizFinished(true);
        onStepProgress?.(4);
        onCompleteQuiz(lesson.id, lesson.grade);
      }
    } else {
      setWrongOption(option);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Navigation Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onClose();
          }}
          className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>{t.reader.closeReader}</span>
        </button>

        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
          {lesson.lessonCode} / {t.home.classes[lesson.grade].toUpperCase()} ·{' '}
          {t.home.subjects[lesson.subject].toUpperCase()} ·{' '}
          {t.contentLanguages[lesson.language].toUpperCase()} ·{' '}
          {isSaved ? t.reader.savedCopyTag : t.reader.onlineCopyTag}
        </p>
      </div>

      {/* Sticky Reading Progress Bar */}
      <div className="sticky top-0 z-20 h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#064E3B] dark:bg-[#6EE7B7] transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Title Block */}
      <div className="pt-1">
        <h1 className="text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {lesson.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{lesson.objective}</p>
      </div>

      {/* Desktop 65% / 35% Split */}
      <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-5 items-start">
        {/* Left Card: Lesson Content */}
        <article className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
            {lesson.sectionHeading}
          </h2>
          <p
            className={`mt-3 leading-[1.6] text-[#334155] dark:text-slate-200 transition-colors ${bodySizeClass} ${
              isSpeaking
                ? 'bg-[#E6F4EE]/70 border-l-4 border-[#064E3B] pl-4 py-2 rounded-r-xl dark:bg-[#0F2922]/70 dark:border-[#6EE7B7]'
                : ''
            }`}
          >
            {lesson.bodyText}
          </p>

          <LessonVisualCards visualType={lesson.visualType} items={lesson.visualItems} />

          <p
            className={`mt-2 leading-[1.6] font-medium text-[#0F172A] dark:text-slate-100 ${bodySizeClass}`}
          >
            {lesson.summaryText}
          </p>
        </article>

        {/* Right Column: 2 Stacked Cards */}
        <div className="space-y-4">
          {/* 1. Reader Action Toolbar Card */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-3">
            {/* Row 1: Listen + A / A+ / A++ */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleToggleSpeech}
                aria-pressed={isSpeaking}
                className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap border cursor-pointer indic-safe ${
                  isSpeaking
                    ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-white dark:border-[#334155]'
                }`}
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4 shrink-0" />
                ) : (
                  <Volume2 className="w-4 h-4 shrink-0" />
                )}
                <span>{isSpeaking ? t.reader.stop : t.reader.listen}</span>
              </button>

              <div className="flex items-center gap-1.5" role="group" aria-label={t.reader.fontSizeAria}>
                {(
                  [
                    { id: 'base', label: 'A' },
                    { id: 'lg', label: 'A+' },
                    { id: 'xl', label: 'A++' },
                  ] as Array<{ id: FontScale; label: string }>
                ).map((sz) => {
                  const active = fontScale === sz.id;
                  return (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setFontScale(sz.id)}
                      aria-pressed={active}
                      className={`min-h-[48px] min-w-[48px] px-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                        active
                          ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A]'
                          : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                      }`}
                    >
                      {sz.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {isSpeaking && voiceMissingNote && (
              <div className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] dark:border-[#92400E]/60 p-3 text-xs font-semibold leading-[1.5]">
                {t.reader.voiceMissingNote}
              </div>
            )}

            {/* Row 2: Save offline + HTML <30 KB */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleSave(lesson.id)}
                aria-pressed={isSaved}
                className={`flex-1 min-h-[48px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap border cursor-pointer indic-safe ${
                  isSaved
                    ? 'bg-[#E6F4EE] text-[#064E3B] border-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]'
                    : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                }`}
              >
                <Bookmark className="w-4 h-4 shrink-0" />
                <span>{isSaved ? t.reader.savedOffline : t.reader.saveOffline}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadHtml}
                className="min-h-[48px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-[#E2E8F0] bg-white text-[#334155] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155] cursor-pointer indic-safe"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{t.reader.downloadHtml}</span>
              </button>
            </div>

            {/* Row 3: Print QR card */}
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onOpenQr(lesson);
              }}
              className="w-full min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:bg-[#1E293B] dark:text-white dark:border-[#334155] cursor-pointer indic-safe"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>{t.reader.printQrCard}</span>
            </button>

            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {downloadNote ? downloadNote : t.reader.audioCaption}
            </p>
          </div>

          {/* 2. Self-Check Quiz Card */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#064E3B] dark:text-[#6EE7B7]">
              <Star className="w-4 h-4 shrink-0" />
              <span>{t.reader.quizTitle}</span>
            </div>

            {correctBanner && !quizFinished && (
              <div className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#0F2922] dark:text-[#6EE7B7] dark:border-[#10B981]/50 p-3 text-xs font-semibold leading-[1.6]">
                {correctBanner}
              </div>
            )}

            {quizFinished ? (
              <div className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] dark:bg-[#0F2922] dark:border-[#10B981]/50 p-4 space-y-3">
                {correctBanner && (
                  <p className="text-xs font-medium text-[#065F46] dark:text-emerald-200 leading-[1.6]">
                    {correctBanner}
                  </p>
                )}
                <div className="flex items-center gap-2 text-base font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                  <Star className="w-5 h-5 shrink-0" />
                  <span>{t.reader.earnedTitle}</span>
                </div>
                <p className="text-sm text-[#065F46] dark:text-emerald-100 leading-[1.6]">
                  {lesson.completionRewardText}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    onBackToLearn();
                  }}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer indic-safe"
                >
                  <ChevronRight className="w-4 h-4 shrink-0" />
                  <span>{t.reader.backToLearnBtn}</span>
                </button>
              </div>
            ) : (
              currentQuestion && (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      {quizIndex + 1} {t.reader.questionOf} {lesson.quiz.length}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A] dark:text-white">
                      {currentQuestion.prompt}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                      {t.reader.helperTap}
                    </p>
                  </div>

                  {wrongOption && (
                    <div className="rounded-xl border border-[#EF4444] bg-[#FEE2E2] text-[#991B1B] dark:bg-rose-950/60 dark:text-rose-200 p-3 text-xs font-semibold">
                      {t.reader.tryAgainPrompt}
                    </div>
                  )}

                  <div className="space-y-2">
                    {currentQuestion.options.map((opt) => {
                      const isWrong = wrongOption === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(opt)}
                          className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-sm font-bold cursor-pointer transition-colors indic-safe ${
                            isWrong
                              ? 'border-[#EF4444] bg-[#FEE2E2] text-[#991B1B] dark:bg-rose-950/60 dark:text-rose-200'
                              : 'border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#0F172A] dark:text-white hover:border-[#064E3B] hover:bg-[#E6F4EE] dark:hover:bg-[#114B3B]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
