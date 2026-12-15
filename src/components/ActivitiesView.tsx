import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ActiveActivityGame, GradeLevel, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { speakText, stopSpeaking } from '../lib/speech.ts';
import { AppleSvg, BananaSvg, MangoSvg } from './Illustrations.tsx';

interface ActivitiesViewProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  selectedClass: GradeLevel;
  activeGame: ActiveActivityGame;
  onSelectGame: (game: ActiveActivityGame) => void;
  onAwardStar: () => void;
}

interface FruitItem {
  id: 'mango' | 'apple' | 'banana';
  english: string;
  englishLower: string;
  kannada: string;
  positionHint: string;
}

const FRUIT_ITEMS: FruitItem[] = [
  {
    id: 'mango',
    english: 'Mango',
    englishLower: 'mango',
    kannada: 'ಮಾವಿನ ಹಣ್ಣು',
    positionHint: 'bottom word',
  },
  {
    id: 'apple',
    english: 'Apple',
    englishLower: 'apple',
    kannada: 'ಸೇಬು',
    positionHint: 'top word',
  },
  {
    id: 'banana',
    english: 'Banana',
    englishLower: 'banana',
    kannada: 'ಬಾಳೆಹಣ್ಣು',
    positionHint: 'middle word',
  },
];

// Right-column order matching specification: ಸೇಬು (Apple), ಬಾಳೆಹಣ್ಣು (Banana), ಮಾವಿನ ಹಣ್ಣು (Mango)
const KANNADA_WORDS_ORDER: FruitItem[] = [FRUIT_ITEMS[1], FRUIT_ITEMS[2], FRUIT_ITEMS[0]];

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({
  t,
  uiLanguage,
  selectedClass,
  activeGame,
  onSelectGame,
  onAwardStar,
}) => {
  // Tap-to-Match state
  const [selectedLeftId, setSelectedLeftId] = useState<FruitItem['id'] | null>(null);
  const [matchedIds, setMatchedIds] = useState<Array<FruitItem['id']>>([]);
  const [lastMatchedItem, setLastMatchedItem] = useState<FruitItem | null>(null);
  const [wrongMatchTarget, setWrongMatchTarget] = useState<FruitItem | null>(null);
  const [speakingFruitId, setSpeakingFruitId] = useState<string | null>(null);
  const [matchStarAwarded, setMatchStarAwarded] = useState(false);

  // Math Lab state
  const [selectedMathAnswer, setSelectedMathAnswer] = useState<number | null>(null);
  const [showVisualHint, setShowVisualHint] = useState(false);
  const [countedMangoes, setCountedMangoes] = useState<number[]>([]);
  const [mathStarAwarded, setMathStarAwarded] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [activeGame]);

  const handleSpeakFruit = (e: React.MouseEvent, item: FruitItem) => {
    e.stopPropagation();
    if (speakingFruitId === item.id) {
      stopSpeaking();
      setSpeakingFruitId(null);
      return;
    }
    speakText(
      `${item.english}. ${item.kannada}`,
      'kn',
      uiLanguage,
      () => setSpeakingFruitId(item.id),
      () => setSpeakingFruitId((prev) => (prev === item.id ? null : prev))
    );
  };

  const handleTapPicture = (id: FruitItem['id']) => {
    if (matchedIds.includes(id)) return;
    setWrongMatchTarget(null);
    setSelectedLeftId(id);
  };

  const handleTapKannadaWord = (wordItem: FruitItem) => {
    if (matchedIds.includes(wordItem.id) || !selectedLeftId) return;
    const expected = FRUIT_ITEMS.find((f) => f.id === selectedLeftId)!;
    if (wordItem.id === selectedLeftId) {
      const nextMatched = [...matchedIds, wordItem.id];
      setMatchedIds(nextMatched);
      setLastMatchedItem(wordItem);
      setWrongMatchTarget(null);
      setSelectedLeftId(null);
      if (!matchStarAwarded) {
        setMatchStarAwarded(true);
        onAwardStar();
      }
    } else {
      setLastMatchedItem(null);
      setWrongMatchTarget(expected);
    }
  };

  const handleResetMatchGame = () => {
    setSelectedLeftId(null);
    setMatchedIds([]);
    setLastMatchedItem(null);
    setWrongMatchTarget(null);
    setMatchStarAwarded(false);
  };

  const handleMathChoice = (num: number) => {
    setSelectedMathAnswer(num);
    if (num === 5 && !mathStarAwarded) {
      setMathStarAwarded(true);
      onAwardStar();
    }
  };

  const handleResetMathGame = () => {
    setSelectedMathAnswer(null);
    setShowVisualHint(false);
    setCountedMangoes([]);
    setMathStarAwarded(false);
  };

  const classUpper = t.home.classes[selectedClass].toUpperCase();

  // =========================================================================
  // HUB SCREEN
  // =========================================================================
  if (activeGame === 'hub') {
    return (
      <div className="space-y-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
            {t.activities.hubEyebrowPrefix} / {classUpper}
          </p>
          <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
            {t.activities.hubTitle}
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
            {t.activities.hubSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Tap to match */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-lg bg-[#FFFBEB] text-[#92400E] border border-[#F59E0B] dark:bg-[#292214] dark:text-[#FDE68A] text-xs font-bold indic-safe">
                ಕನ್ನಡ
              </span>
              <h2 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                {t.activities.tapMatchCardTitle}
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                {t.activities.tapMatchCardDesc}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectGame('tap_match')}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>{t.activities.startBtn}</span>
              </button>
            </div>
          </div>

          {/* Card 2: Visual math lab */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-lg bg-[#EFF6FF] text-[#1E40AF] border border-[#3B82F6] dark:bg-[#132238] dark:text-sky-200 text-xs font-bold indic-safe">
                {t.home.subjects.Mathematics.name}
              </span>
              <h2 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                {t.activities.mathLabCardTitle}
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                {t.activities.mathLabCardDesc}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectGame('math_lab')}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>{t.activities.startBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // GAME A: TAP-TO-MATCH
  // =========================================================================
  if (activeGame === 'tap_match') {
    const selectedPicture = FRUIT_ITEMS.find((f) => f.id === selectedLeftId) || null;
    const allMatched = matchedIds.length === 3;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectGame('hub')}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>{t.activities.backToActivities}</span>
          </button>

          <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] text-xs font-bold text-[#064E3B] dark:text-[#6EE7B7] font-mono-tabular">
            {matchedIds.length} {t.activities.matchedOf}
          </span>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
            {t.activities.wordGameEyebrowPrefix} / {classUpper}
          </p>
          <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
            {t.activities.tapMatchTitle}
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
            {t.activities.tapMatchSubtitle}
          </p>
        </div>

        {/* 2-Column Matching Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: PICTURES */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {t.activities.picturesCol}
            </p>
            {FRUIT_ITEMS.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeftId === item.id;
              const isSpeaking = speakingFruitId === item.id;

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={isMatched ? -1 : 0}
                  onClick={() => handleTapPicture(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTapPicture(item.id);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[76px] rounded-2xl p-3.5 border flex items-center justify-between gap-3 transition-colors ${
                    isMatched
                      ? 'bg-[#E6F4EE] border-[1.5px] border-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] cursor-default'
                      : isSelected
                      ? 'bg-[#E6F4EE] border-2 border-[#064E3B] dark:bg-[#114B3B] dark:border-[#6EE7B7] cursor-pointer'
                      : 'bg-white border-[#E2E8F0] hover:border-slate-300 dark:bg-[#111827] dark:border-[#334155] cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] dark:bg-[#292214] flex items-center justify-center shrink-0">
                      {item.id === 'mango' && <MangoSvg className="w-9 h-9" />}
                      {item.id === 'apple' && <AppleSvg className="w-9 h-9" />}
                      {item.id === 'banana' && <BananaSvg className="w-9 h-9" />}
                    </div>
                    <div>
                      <p className="text-base font-bold text-[#0F172A] dark:text-white">
                        {item.english}
                      </p>
                      {isMatched && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                          <Check className="w-3.5 h-3.5" />
                          <span>{item.kannada}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleSpeakFruit(e, item)}
                    className={`min-h-[48px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border whitespace-nowrap cursor-pointer indic-safe ${
                      isSpeaking
                        ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A]'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                    }`}
                  >
                    {isSpeaking ? (
                      <VolumeX className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{isSpeaking ? t.activities.stopBtn : t.activities.listenBtn}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: WORDS · ಕನ್ನಡ */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {t.activities.wordsCol}
            </p>
            {KANNADA_WORDS_ORDER.map((wordItem) => {
              const isMatched = matchedIds.includes(wordItem.id);
              return (
                <button
                  key={wordItem.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleTapKannadaWord(wordItem)}
                  className={`w-full min-h-[76px] rounded-2xl p-4 border flex items-center justify-between gap-3 text-left transition-colors indic-safe ${
                    isMatched
                      ? 'bg-[#E6F4EE] border-[1.5px] border-[#064E3B] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] cursor-default'
                      : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#064E3B] dark:bg-[#111827] dark:border-[#334155] dark:text-white cursor-pointer'
                  }`}
                >
                  <span className="text-lg font-bold">{wordItem.kannada}</span>
                  {isMatched && <Check className="w-5 h-5 shrink-0 text-[#064E3B] dark:text-[#6EE7B7]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Feedback Banner */}
        {wrongMatchTarget ? (
          <div className="rounded-2xl border border-[#EF4444] bg-[#FEE2E2] text-[#991B1B] dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-100 p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold leading-[1.6]">
              {t.activities.wrongBannerPrefix} {wrongMatchTarget.englishLower}.{' '}
              {t.activities.wrongHintSuffix} {wrongMatchTarget.positionHint}.
            </p>
            <button
              type="button"
              onClick={() => setWrongMatchTarget(null)}
              className="min-h-[48px] px-4 py-2 rounded-xl bg-white text-[#991B1B] border border-[#FCA5A5] text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {t.activities.tryAgainBtn}
            </button>
          </div>
        ) : lastMatchedItem ? (
          <div className="rounded-2xl border-[1.5px] border-[#064E3B] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold leading-[1.6]">
              <Star className="w-4 h-4 shrink-0" />
              <span>
                {t.activities.starBannerPrefix} — {lastMatchedItem.kannada} {t.activities.meansLabel}{' '}
                {lastMatchedItem.englishLower}.
              </span>
            </div>
            <div className="flex items-center gap-2">
              {allMatched && (
                <button
                  type="button"
                  onClick={handleResetMatchGame}
                  className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white text-[#064E3B] border border-[#A7F3D0] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.activities.playAgainBtn}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectGame('hub')}
                className="min-h-[48px] px-4 py-2 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span>{t.activities.moreActivitiesBtn}</span>
              </button>
            </div>
          </div>
        ) : selectedPicture ? (
          <div className="rounded-2xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:border-[#6EE7B7]/40 dark:text-[#6EE7B7] p-4 text-sm font-semibold leading-[1.6]">
            {selectedPicture.english} {t.activities.selectedBannerSuffix}{' '}
            {selectedPicture.englishLower}.
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-4 text-sm font-medium text-[#475569] dark:text-slate-300 leading-[1.6]">
            {t.activities.initialBanner}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // GAME B: VISUAL MATH LAB
  // =========================================================================
  const mathSolved = selectedMathAnswer === 5;
  const mathWrong = selectedMathAnswer !== null && selectedMathAnswer !== 5;

  return (
    <div className="space-y-5">
      <div>
        <button
          type="button"
          onClick={() => onSelectGame('hub')}
          className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer indic-safe"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>{t.activities.backToActivities}</span>
        </button>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.activities.mathEyebrowPrefix} / {classUpper}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.activities.mathTitle}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
          {t.activities.mathSubtitle}
        </p>
      </div>

      {/* Visual Tray: 5 Warm Cream Mango Squares */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
        <div className="grid grid-cols-5 gap-2.5 sm:gap-4">
          {[1, 2, 3, 4, 5].map((num) => {
            const counted = countedMangoes.includes(num);
            return (
              <button
                key={num}
                type="button"
                onClick={() =>
                  setCountedMangoes((prev) =>
                    prev.includes(num) ? prev : [...prev, num]
                  )
                }
                aria-label={`Mango ${num}`}
                className={`aspect-square rounded-2xl bg-[#FEF3C7] dark:bg-[#292214] border flex flex-col items-center justify-center p-2 cursor-pointer transition-colors ${
                  counted
                    ? 'border-2 border-[#064E3B] dark:border-[#6EE7B7]'
                    : 'border-[#FDE68A] dark:border-[#92400E]/60'
                }`}
              >
                <MangoSvg className="w-9 h-9 sm:w-12 sm:h-12" />
                {counted && (
                  <span className="mt-1 text-xs font-extrabold text-[#064E3B] dark:text-[#6EE7B7]">
                    {num}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* CHOOSE YOUR ANSWER */}
        <div className="mt-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
            {t.activities.chooseAnswerLabel}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {[3, 4, 5, 6].map((num) => {
              const isCorrectSelected = mathSolved && num === 5;
              const isWrongSelected = selectedMathAnswer === num && num !== 5;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleMathChoice(num)}
                  aria-pressed={selectedMathAnswer === num}
                  className={`min-h-[56px] rounded-xl text-xl font-bold border cursor-pointer transition-colors ${
                    isCorrectSelected
                      ? 'bg-[#E6F4EE] border-2 border-[#064E3B] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7]'
                      : isWrongSelected
                      ? 'bg-[#FEE2E2] border-[#EF4444] text-[#991B1B] dark:bg-rose-950/60 dark:text-rose-200'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#064E3B] dark:bg-[#1E293B] dark:border-[#334155] dark:text-white'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>

        {/* Show visual hint button */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowVisualHint((prev) => !prev)}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
          >
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>{showVisualHint ? t.activities.hideHintBtn : t.activities.showHintBtn}</span>
          </button>

          {showVisualHint && (
            <div className="mt-3 rounded-xl border border-[#FDE68A] bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:border-[#92400E]/60 dark:text-[#FDE68A] p-4 text-sm leading-[1.6]">
              <strong>{t.activities.hintTitle}</strong> — {t.activities.hintBody}
            </div>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {mathWrong && (
        <div className="rounded-2xl border border-[#EF4444] bg-[#FEE2E2] text-[#991B1B] dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-100 p-4 text-sm font-semibold">
          {t.activities.mathWrongFeedback}
        </div>
      )}

      {mathSolved && (
        <div className="rounded-2xl border-[1.5px] border-[#064E3B] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold leading-[1.6]">
            <Star className="w-4 h-4 shrink-0" />
            <span>
              {t.activities.mathSuccessTitle} — {t.activities.mathSuccessBody}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetMathGame}
              className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white text-[#064E3B] border border-[#A7F3D0] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.activities.playAgainBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectGame('hub')}
              className="min-h-[48px] px-4 py-2 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronRight className="w-3.5 h-3.5" />
              <span>{t.activities.moreActivitiesBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
