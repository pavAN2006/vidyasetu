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
import {
  AppleSvg,
  BananaSvg,
  CowSvg,
  ElephantSvg,
  MangoSvg,
  PeacockSvg,
  ShapeSvg,
} from './Illustrations.tsx';
import { QuizzesPanel } from './QuizzesPanel.tsx';
import { WordScrambleGame } from './WordScrambleGame.tsx';

interface ActivitiesViewProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  selectedClass: GradeLevel;
  activeGame: ActiveActivityGame;
  initialSubMode?: 'quizzes' | 'games';
  onSelectGame: (game: ActiveActivityGame) => void;
  onCompleteRound: (grade: GradeLevel) => void;
}

type MatchLang = 'kn' | 'hi';
type RoundKey = 'fruits' | 'animals' | 'shapes' | 'science' | 'space' | 'school';

interface MatchItem {
  id: string;
  labels: Record<UiLanguage, string>;
  knWord: string;
  hiWord: string;
  renderIcon: () => React.ReactNode;
}

interface MatchRound {
  key: RoundKey;
  items: MatchItem[];
  rightOrderIds: [string, string, string];
}

const MATCH_ROUNDS: MatchRound[] = [
  {
    key: 'fruits',
    rightOrderIds: ['apple', 'banana', 'mango'],
    items: [
      {
        id: 'mango',
        labels: { en: 'Mango', kn: 'ಮಾವಿನ ಹಣ್ಣು (Mango)', hi: 'आम (Mango)' },
        knWord: 'ಮಾವಿನ ಹಣ್ಣು',
        hiWord: 'आम',
        renderIcon: () => <MangoSvg className="w-9 h-9" />,
      },
      {
        id: 'apple',
        labels: { en: 'Apple', kn: 'ಸೇಬು (Apple)', hi: 'सेब (Apple)' },
        knWord: 'ಸೇಬು',
        hiWord: 'सेब',
        renderIcon: () => <AppleSvg className="w-9 h-9" />,
      },
      {
        id: 'banana',
        labels: { en: 'Banana', kn: 'ಬಾಳೆಹಣ್ಣು (Banana)', hi: 'केला (Banana)' },
        knWord: 'ಬಾಳೆಹಣ್ಣು',
        hiWord: 'केला',
        renderIcon: () => <BananaSvg className="w-9 h-9" />,
      },
    ],
  },
  {
    key: 'animals',
    rightOrderIds: ['elephant', 'cow', 'peacock'],
    items: [
      {
        id: 'cow',
        labels: { en: 'Cow', kn: 'ಹಸು (Cow)', hi: 'गाय (Cow)' },
        knWord: 'ಹಸು',
        hiWord: 'गाय',
        renderIcon: () => <CowSvg className="w-9 h-9" />,
      },
      {
        id: 'elephant',
        labels: { en: 'Elephant', kn: 'ಆನೆ (Elephant)', hi: 'हाथी (Elephant)' },
        knWord: 'ಆನೆ',
        hiWord: 'हाथी',
        renderIcon: () => <ElephantSvg className="w-9 h-9" />,
      },
      {
        id: 'peacock',
        labels: { en: 'Peacock', kn: 'ನವಿಲು (Peacock)', hi: 'मोर (Peacock)' },
        knWord: 'ನವಿಲು',
        hiWord: 'मोर',
        renderIcon: () => <PeacockSvg className="w-9 h-9" />,
      },
    ],
  },
  {
    key: 'shapes',
    rightOrderIds: ['triangle', 'circle', 'square'],
    items: [
      {
        id: 'circle',
        labels: { en: 'Circle', kn: 'ವೃತ್ತ (Circle)', hi: 'गोला (Circle)' },
        knWord: 'ವೃತ್ತ',
        hiWord: 'गोला',
        renderIcon: () => <ShapeSvg kind="circle" className="w-9 h-9" />,
      },
      {
        id: 'square',
        labels: { en: 'Square', kn: 'ಚೌಕ (Square)', hi: 'वर्ग (Square)' },
        knWord: 'ಚೌಕ',
        hiWord: 'वर्ग',
        renderIcon: () => <ShapeSvg kind="square" className="w-9 h-9" />,
      },
      {
        id: 'triangle',
        labels: { en: 'Triangle', kn: 'ತ್ರಿಕೋನ (Triangle)', hi: 'त्रिभुज (Triangle)' },
        knWord: 'ತ್ರಿಕೋನ',
        hiWord: 'त्रिभुज',
        renderIcon: () => <ShapeSvg kind="triangle" className="w-9 h-9" />,
      },
    ],
  },
  {
    key: 'science',
    rightOrderIds: ['water', 'leaf', 'sun'],
    items: [
      {
        id: 'sun',
        labels: { en: 'Sun', kn: 'ಸೂರ್ಯ (Sun)', hi: 'सूरज (Sun)' },
        knWord: 'ಸೂರ್ಯ',
        hiWord: 'सूरज',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">☀️</span>,
      },
      {
        id: 'leaf',
        labels: { en: 'Leaf', kn: 'ಎಲೆ (Leaf)', hi: 'पत्ती (Leaf)' },
        knWord: 'ಎಲೆ',
        hiWord: 'पत्ती',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">🍃</span>,
      },
      {
        id: 'water',
        labels: { en: 'Water', kn: 'ನೀರು (Water)', hi: 'पानी (Water)' },
        knWord: 'ನೀರು',
        hiWord: 'पानी',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">💧</span>,
      },
    ],
  },
  {
    key: 'space',
    rightOrderIds: ['moon', 'earth', 'star'],
    items: [
      {
        id: 'earth',
        labels: { en: 'Earth', kn: 'ಭೂಮಿ (Earth)', hi: 'पृथ्वी (Earth)' },
        knWord: 'ಭೂಮಿ',
        hiWord: 'पृथ्वी',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">🌍</span>,
      },
      {
        id: 'moon',
        labels: { en: 'Moon', kn: 'ಚಂದ್ರ (Moon)', hi: 'चाँद (Moon)' },
        knWord: 'ಚಂದ್ರ',
        hiWord: 'चाँद',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">🌙</span>,
      },
      {
        id: 'star',
        labels: { en: 'Star', kn: 'ನಕ್ಷತ್ರ (Star)', hi: 'तारा (Star)' },
        knWord: 'ನಕ್ಷತ್ರ',
        hiWord: 'तारा',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">⭐</span>,
      },
    ],
  },
  {
    key: 'school',
    rightOrderIds: ['pencil', 'book', 'teacher'],
    items: [
      {
        id: 'book',
        labels: { en: 'Book', kn: 'ಪುಸ್ತಕ (Book)', hi: 'किताब (Book)' },
        knWord: 'ಪುಸ್ತಕ',
        hiWord: 'किताब',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">📘</span>,
      },
      {
        id: 'pencil',
        labels: { en: 'Pencil', kn: 'ಪೆನ್ಸಿಲ್ (Pencil)', hi: 'पेंसिल (Pencil)' },
        knWord: 'ಪೆನ್ಸಿಲ್',
        hiWord: 'पेंसिल',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">✏️</span>,
      },
      {
        id: 'teacher',
        labels: { en: 'Teacher', kn: 'ಶಿಕ್ಷಕರು (Teacher)', hi: 'शिक्षक (Teacher)' },
        knWord: 'ಶಿಕ್ಷಕರು',
        hiWord: 'शिक्षक',
        renderIcon: () => <span className="text-2xl" aria-hidden="true">👩‍🏫</span>,
      },
    ],
  },
];

interface MathPuzzle {
  id: string;
  grade: GradeLevel;
  title: Record<UiLanguage, string>;
  subtitle: Record<UiLanguage, string>;
  hintBody: Record<UiLanguage, string>;
  successBody: Record<UiLanguage, string>;
  kind: 'mango' | 'apple' | 'banana';
  totalCount: number;
  subtractCount?: number;
  splitAfter?: number;
  options: [number, number, number, number];
  answer: number;
}

const MATH_PUZZLES: MathPuzzle[] = [
  {
    id: 'math-1',
    grade: 'Class 2',
    title: { en: 'How many mangoes?', kn: 'ಎಷ್ಟು ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ?', hi: 'कितने आम हैं?' },
    subtitle: {
      en: 'Count the mangoes. Tap the right number.',
      kn: 'ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ. ಸರಿಯಾದ ಸಂಖ್ಯೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      hi: 'आम गिनें। सही संख्या पर टैप करें।',
    },
    hintBody: {
      en: 'Point to each mango as you count: 1, 2, 3, 4, 5.',
      kn: 'ಪ್ರತಿ ಹಣ್ಣನ್ನು ತೋರಿಸುತ್ತಾ ಎಣಿಸಿ: 1, 2, 3, 4, 5.',
      hi: 'गिनते समय हर आम पर उंगली रखें: 1, 2, 3, 4, 5।',
    },
    successBody: {
      en: 'There are five mangoes. You counted each one once.',
      kn: 'ಇಲ್ಲಿ ಐದು ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ. ನೀವು ಪ್ರತಿಯೊಂದನ್ನು ಒಮ್ಮೆ ಎಣಿಸಿದ್ದೀರಿ.',
      hi: 'यहाँ पाँच आम हैं। आपने हर एक को एक बार गिना।',
    },
    kind: 'mango',
    totalCount: 5,
    options: [3, 4, 5, 6],
    answer: 5,
  },
  {
    id: 'math-2',
    grade: 'Class 2',
    title: {
      en: '4 apples + 2 apples = ?',
      kn: '4 ಸೇಬು + 2 ಸೇಬು = ?',
      hi: '4 सेब + 2 सेब = ?',
    },
    subtitle: {
      en: 'Add both groups of apples together.',
      kn: 'ಎರಡೂ ಗುಂಪಿನ ಸೇಬುಗಳನ್ನು ಒಟ್ಟಿಗೆ ಎಣಿಸಿ.',
      hi: 'दोनों समूहों के सेबों को जोड़ें।',
    },
    hintBody: {
      en: 'Count the first 4 apples, then count 2 more: 5, 6.',
      kn: 'ಮೊದಲ 4 ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ, ನಂತರ ಇನ್ನೂ 2 ಎಣಿಸಿ: 5, 6.',
      hi: 'पहले 4 सेब गिनें, फिर 2 और गिनें: 5, 6।',
    },
    successBody: {
      en: '4 apples plus 2 apples makes 6 apples!',
      kn: '4 ಸೇಬು ಮತ್ತು 2 ಸೇಬು ಸೇರಿಸಿದರೆ 6 ಸೇಬುಗಳಾಗುತ್ತವೆ!',
      hi: '4 सेब और 2 सेब मिलाकर 6 सेब होते हैं!',
    },
    kind: 'apple',
    totalCount: 6,
    splitAfter: 4,
    options: [5, 6, 7, 8],
    answer: 6,
  },
  {
    id: 'math-3',
    grade: 'Class 3',
    title: {
      en: '7 mangoes − 3 eaten = ?',
      kn: '7 ಮಾವಿನ ಹಣ್ಣು − 3 ತಿಂದರೆ = ?',
      hi: '7 आम − 3 खाए गए = ?',
    },
    subtitle: {
      en: 'Count how many bright mangoes are left.',
      kn: 'ಉಳಿದಿರುವ ಹಣ್ಣುಗಳು ಎಷ್ಟು ಎಂದು ಎಣಿಸಿ.',
      hi: 'गिनें कि कितने आम बचे हैं।',
    },
    hintBody: {
      en: 'Start with 7 mangoes. 3 are faded out. Count the bright ones: 1, 2, 3, 4.',
      kn: '7 ಹಣ್ಣುಗಳಲ್ಲಿ 3 ತೆಗೆದರೆ ಉಳಿದವುಗಳನ್ನು ಎಣಿಸಿ: 1, 2, 3, 4.',
      hi: '7 में से 3 कम करें और बचे हुए आम गिनें: 1, 2, 3, 4।',
    },
    successBody: {
      en: '7 minus 3 leaves 4 mangoes!',
      kn: '7 ರಲ್ಲಿ 3 ಹೋದರೆ 4 ಮಾವಿನ ಹಣ್ಣುಗಳು ಉಳಿಯುತ್ತವೆ!',
      hi: '7 में से 3 घटाने पर 4 आम बचते हैं!',
    },
    kind: 'mango',
    totalCount: 7,
    subtractCount: 3,
    options: [3, 4, 5, 6],
    answer: 4,
  },
  {
    id: 'math-4',
    grade: 'Class 4',
    title: {
      en: '3 bananas + 5 bananas = ?',
      kn: '3 ಬಾಳೆಹಣ್ಣು + 5 ಬಾಳೆಹಣ್ಣು = ?',
      hi: '3 केले + 5 केले = ?',
    },
    subtitle: {
      en: 'Count all the bananas in both groups.',
      kn: 'ಎರಡೂ ಗುಂಪಿನ ಬಾಳೆಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ.',
      hi: 'दोनों समूहों के सभी केले गिनें।',
    },
    hintBody: {
      en: 'Count 3 bananas first, then count 5 more up to 8.',
      kn: 'ಮೊದಲು 3 ಎಣಿಸಿ, ನಂತರ ಇನ್ನೂ 5 ಸೇರಿಸಿ 8 ರವರೆಗೆ ಎಣಿಸಿ.',
      hi: 'पहले 3 केले गिनें, फिर 5 और गिनकर 8 तक पहुँचें।',
    },
    successBody: {
      en: '3 plus 5 equals 8 bananas!',
      kn: '3 ಮತ್ತು 5 ಸೇರಿಸಿದರೆ 8 ಬಾಳೆಹಣ್ಣುಗಳಾಗುತ್ತವೆ!',
      hi: '3 और 5 मिलकर 8 केले होते हैं!',
    },
    kind: 'banana',
    totalCount: 8,
    splitAfter: 3,
    options: [7, 8, 9, 10],
    answer: 8,
  },
  {
    id: 'math-5',
    grade: 'Class 5',
    title: {
      en: '2 groups of 4 mangoes = ?',
      kn: '4 ರ 2 ಗುಂಪುಗಳು = ?',
      hi: '4 आमों के 2 समूह = ?',
    },
    subtitle: {
      en: 'Skip-count by 4s to find the total.',
      kn: 'ಒಟ್ಟು ಎಷ್ಟು ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ ಎಂದು ಎಣಿಸಿ.',
      hi: 'दोनों समूहों में कुल आम गिनें।',
    },
    hintBody: {
      en: 'Add 4 mangoes in the first group and 4 in the second group: 4 + 4 = 8.',
      kn: 'ಮೊದಲ ಗುಂಪಿನಲ್ಲಿ 4, ಎರಡನೇ ಗುಂಪಿನಲ್ಲಿ 4: 4 + 4 = 8.',
      hi: 'पहले समूह में 4 और दूसरे में 4 आम हैं: 4 + 4 = 8।',
    },
    successBody: {
      en: '2 groups of 4 mangoes equals 8 mangoes!',
      kn: '4 ರ 2 ಗುಂಪುಗಳು ಎಂದರೆ 8 ಮಾವಿನ ಹಣ್ಣುಗಳು!',
      hi: '4 के 2 समूह बराबर 8 आम होते हैं!',
    },
    kind: 'mango',
    totalCount: 8,
    splitAfter: 4,
    options: [6, 8, 10, 12],
    answer: 8,
  },
];

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({
  t,
  uiLanguage,
  selectedClass,
  activeGame,
  initialSubMode = 'games',
  onSelectGame,
  onCompleteRound,
}) => {
  const [subMode, setSubMode] = useState<'quizzes' | 'games'>(initialSubMode);
  useEffect(() => {
    setSubMode(initialSubMode);
  }, [initialSubMode]);

  // Tap-to-Match state
  const [matchLang, setMatchLang] = useState<MatchLang>(uiLanguage === 'hi' ? 'hi' : 'kn');
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [lastMatchedItem, setLastMatchedItem] = useState<MatchItem | null>(null);
  const [wrongWordId, setWrongWordId] = useState<string | null>(null);
  const [wrongExpectedItem, setWrongExpectedItem] = useState<MatchItem | null>(null);
  const [speakingItemId, setSpeakingItemId] = useState<string | null>(null);
  const [roundStarAwarded, setRoundStarAwarded] = useState(false);

  // Math Lab state
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedMathAnswer, setSelectedMathAnswer] = useState<number | null>(null);
  const [showVisualHint, setShowVisualHint] = useState(false);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [puzzleStarAwarded, setPuzzleStarAwarded] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [activeGame]);

  const currentRound = MATCH_ROUNDS[roundIdx];
  const rightOrderedItems = currentRound.rightOrderIds.map(
    (id) => currentRound.items.find((item) => item.id === id)!
  );

  const handleResetMatchRound = (nextRoundIdx = roundIdx) => {
    stopSpeaking();
    setSpeakingItemId(null);
    setRoundIdx(nextRoundIdx);
    setSelectedLeftId(null);
    setMatchedIds([]);
    setLastMatchedItem(null);
    setWrongWordId(null);
    setWrongExpectedItem(null);
    setRoundStarAwarded(false);
  };

  const handleSpeakItem = (e: React.MouseEvent, item: MatchItem) => {
    e.stopPropagation();
    if (speakingItemId === item.id) {
      stopSpeaking();
      setSpeakingItemId(null);
      return;
    }
    const targetWord = matchLang === 'kn' ? item.knWord : item.hiWord;
    speakText(
      `${item.labels.en}. ${targetWord}`,
      matchLang,
      uiLanguage,
      () => setSpeakingItemId(item.id),
      () => setSpeakingItemId((prev) => (prev === item.id ? null : prev))
    );
  };

  const handleTapPicture = (id: string) => {
    if (matchedIds.includes(id)) return;
    setWrongWordId(null);
    setWrongExpectedItem(null);
    setSelectedLeftId(id);
  };

  const handleTapWord = (wordItem: MatchItem) => {
    if (matchedIds.includes(wordItem.id) || !selectedLeftId) return;
    const expected = currentRound.items.find((f) => f.id === selectedLeftId)!;
    if (wordItem.id === selectedLeftId) {
      const nextMatched = [...matchedIds, wordItem.id];
      setMatchedIds(nextMatched);
      setLastMatchedItem(wordItem);
      setWrongWordId(null);
      setWrongExpectedItem(null);
      setSelectedLeftId(null);
      if (nextMatched.length === 3 && !roundStarAwarded) {
        setRoundStarAwarded(true);
        onCompleteRound(selectedClass);
      }
    } else {
      setLastMatchedItem(null);
      setWrongWordId(wordItem.id);
      setWrongExpectedItem(expected);
      window.setTimeout(() => {
        setWrongWordId((prev) => (prev === wordItem.id ? null : prev));
      }, 900);
    }
  };

  const currentPuzzle = MATH_PUZZLES[puzzleIdx];
  const mathSolved = selectedMathAnswer === currentPuzzle.answer;
  const mathWrong =
    selectedMathAnswer !== null && selectedMathAnswer !== currentPuzzle.answer;

  const handleMathChoice = (num: number) => {
    setSelectedMathAnswer(num);
    if (num === currentPuzzle.answer && !puzzleStarAwarded) {
      setPuzzleStarAwarded(true);
      onCompleteRound(currentPuzzle.grade);
    }
  };

  const handleSelectPuzzle = (nextIdx: number) => {
    setPuzzleIdx(nextIdx);
    setSelectedMathAnswer(null);
    setShowVisualHint(false);
    setCountedIndices([]);
    setPuzzleStarAwarded(false);
  };

  const classUpper = t.home.classes[selectedClass].toUpperCase();

  // =========================================================================
  // WORD SCRAMBLE GAME
  // =========================================================================
  if (activeGame === 'word_scramble') {
    return (
      <WordScrambleGame
        selectedClass={selectedClass}
        onBack={() => onSelectGame('hub')}
        onCompleteRound={onCompleteRound}
      />
    );
  }

  // =========================================================================
  // HUB SCREEN (Quizzes & Games Sub-Tabs)
  // =========================================================================
  if (activeGame === 'hub') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
              {t.activities.hubEyebrowPrefix} / {classUpper}
            </p>
            <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
              Quizzes & Games
            </h1>
            <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
              15 interactive quizzes and 3 playful games — zero downloads needed.
            </p>
          </div>

          <div className="inline-flex rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#1B2230] p-1 gap-1">
            <button
              type="button"
              onClick={() => setSubMode('quizzes')}
              className={`min-h-[42px] px-4 py-1.5 rounded-xl text-xs font-black cursor-pointer ${
                subMode === 'quizzes'
                  ? 'bg-[#059669] text-white'
                  : 'text-[#475569] dark:text-slate-300'
              }`}
            >
              Quizzes (15)
            </button>
            <button
              type="button"
              onClick={() => setSubMode('games')}
              className={`min-h-[42px] px-4 py-1.5 rounded-xl text-xs font-black cursor-pointer ${
                subMode === 'games'
                  ? 'bg-[#059669] text-white'
                  : 'text-[#475569] dark:text-slate-300'
              }`}
            >
              Games (3)
            </button>
          </div>
        </div>

        {subMode === 'quizzes' ? (
          <QuizzesPanel
            selectedClass={selectedClass}
            onCompleteQuiz={(grade) => onCompleteRound(grade)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#E2E8F0] dark:border-[#334155] border-b-4 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-[#FFFBEB] text-[#92400E] border border-[#F59E0B] dark:bg-[#292214] dark:text-[#FDE68A] text-xs font-bold indic-safe">
                  6 Decks · ಕನ್ನಡ / हिन्दी
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                  {t.activities.tapMatchCardTitle}
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                  Match fruits, animals, shapes, science, space, and school words.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectGame('tap_match')}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-sm font-black inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>{t.activities.startBtn}</span>
              </button>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#E2E8F0] dark:border-[#334155] border-b-4 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-[#EFF6FF] text-[#1E40AF] border border-[#3B82F6] dark:bg-[#132238] dark:text-sky-200 text-xs font-bold indic-safe">
                  5 Levels · {t.home.subjects.Mathematics}
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                  {t.activities.mathLabCardTitle}
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                  {t.activities.mathLabCardDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectGame('math_lab')}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-sm font-black inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer indic-safe"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>{t.activities.startBtn}</span>
              </button>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#E2E8F0] dark:border-[#334155] border-b-4 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-[#EDE9FE] text-[#5B21B6] border border-[#7C3AED] dark:bg-[#251B3A] dark:text-[#DDD6FE] text-xs font-bold">
                  5 Riddles · Spelling
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                  Word Scramble & Riddles
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                  Unscramble clues about fruits, rivers, planets, and school!
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectGame('word_scramble')}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#7C3AED] text-white border-b-4 border-[#5B21B6] text-sm font-black inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>{t.activities.startBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // GAME A: TAP-TO-MATCH (Multi-round & Kannada / Hindi Toggle)
  // =========================================================================
  if (activeGame === 'tap_match') {
    const selectedPicture =
      currentRound.items.find((f) => f.id === selectedLeftId) || null;
    const allMatched = matchedIds.length === 3;
    const nextRoundIdx = (roundIdx + 1) % MATCH_ROUNDS.length;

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

          <div className="flex flex-wrap items-center gap-2">
            {/* Internal ಕನ್ನಡ / हिन्दी Language Toggle */}
            <div className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-1">
              {(['kn', 'hi'] as MatchLang[]).map((langCode) => {
                const active = matchLang === langCode;
                return (
                  <button
                    key={langCode}
                    type="button"
                    onClick={() => {
                      setMatchLang(langCode);
                      handleResetMatchRound(roundIdx);
                    }}
                    aria-pressed={active}
                    className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap indic-safe ${
                      active
                        ? 'bg-[#064E3B] text-white dark:bg-[#67E8F9] dark:text-[#0F172A]'
                        : 'text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {langCode === 'kn' ? 'ಕನ್ನಡ' : 'हिन्दी'}
                  </button>
                );
              })}
            </div>

            <span className="px-3 py-2 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] text-xs font-bold text-[#064E3B] dark:text-[#6EE7B7] font-mono-tabular">
              {matchedIds.length} {t.activities.matchedOf}
            </span>
          </div>
        </div>

        {/* Title & Round Selector Pills */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
              {t.activities.wordGameEyebrowPrefix} / {classUpper} · {t.activities.roundLabel}{' '}
              {roundIdx + 1}/{MATCH_ROUNDS.length}
            </p>
            <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
              {t.activities.tapMatchTitle}
            </h1>
            <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
              {matchLang === 'kn'
                ? t.activities.tapMatchSubtitleKn
                : t.activities.tapMatchSubtitleHi}
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1">
            {MATCH_ROUNDS.map((r, idx) => (
              <button
                key={r.key}
                type="button"
                onClick={() => handleResetMatchRound(idx)}
                className={`min-h-[44px] shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer whitespace-nowrap indic-safe ${
                  roundIdx === idx
                    ? 'bg-[#E6F4EE] text-[#064E3B] border-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#111827] dark:text-slate-300 dark:border-[#334155]'
                }`}
              >
                {(t.activities.roundTitles as Record<string, string>)[r.key] || r.key.charAt(0).toUpperCase() + r.key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Matching Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: PICTURES */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {t.activities.picturesCol}
            </p>
            {currentRound.items.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeftId === item.id;
              const isSpeaking = speakingItemId === item.id;
              const matchedWord = matchLang === 'kn' ? item.knWord : item.hiWord;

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
                      {item.renderIcon()}
                    </div>
                    <div>
                      <p className="text-base font-bold text-[#0F172A] dark:text-white indic-safe">
                        {item.labels[uiLanguage]}
                      </p>
                      {isMatched && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                          <Check className="w-3.5 h-3.5" />
                          <span>{matchedWord}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleSpeakItem(e, item)}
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

          {/* Right Column: WORDS */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {matchLang === 'kn' ? t.activities.wordsColKn : t.activities.wordsColHi}
            </p>
            {rightOrderedItems.map((wordItem) => {
              const isMatched = matchedIds.includes(wordItem.id);
              const isWrongFlash = wrongWordId === wordItem.id;
              const wordText = matchLang === 'kn' ? wordItem.knWord : wordItem.hiWord;

              return (
                <button
                  key={wordItem.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleTapWord(wordItem)}
                  className={`w-full min-h-[76px] rounded-2xl p-4 border flex items-center justify-between gap-3 text-left transition-colors indic-safe ${
                    isMatched
                      ? 'bg-[#E6F4EE] border-[1.5px] border-[#064E3B] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] cursor-default'
                      : isWrongFlash
                      ? 'bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A] cursor-pointer'
                      : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#064E3B] dark:bg-[#111827] dark:border-[#334155] dark:text-white cursor-pointer'
                  }`}
                >
                  <span className="text-lg font-bold">{wordText}</span>
                  {isMatched && (
                    <Check className="w-5 h-5 shrink-0 text-[#064E3B] dark:text-[#6EE7B7]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Feedback Banner */}
        {wrongExpectedItem ? (
          <div className="rounded-2xl border-2 border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] dark:bg-[#2E2514] dark:border-[#F59E0B] dark:text-[#FDE68A] p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold leading-[1.6]">
              {t.kidsUi.warmTryAgain} {t.activities.wrongTryAgain}{' '}
              {wrongExpectedItem.labels[uiLanguage]}.
            </p>
            <button
              type="button"
              onClick={() => setWrongExpectedItem(null)}
              className="min-h-[48px] px-4 py-2 rounded-2xl bg-white text-[#92400E] border-2 border-[#F59E0B] text-xs font-extrabold cursor-pointer whitespace-nowrap active:scale-95"
            >
              {t.activities.tryAgainBtn}
            </button>
          </div>
        ) : lastMatchedItem ? (
          <div className="rounded-2xl border-[1.5px] border-[#064E3B] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold leading-[1.6]">
              <Star className="w-4 h-4 shrink-0" />
              <span>
                {allMatched ? t.activities.starBannerPrefix : t.activities.goodMatchPrefix} —{' '}
                {matchLang === 'kn' ? lastMatchedItem.knWord : lastMatchedItem.hiWord}{' '}
                {t.activities.meansLabel} {lastMatchedItem.labels.en.toLowerCase()}.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {allMatched && (
                <button
                  type="button"
                  onClick={() => handleResetMatchRound(nextRoundIdx)}
                  className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white text-[#064E3B] border border-[#A7F3D0] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.activities.nextRoundBtn}</span>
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
            {selectedPicture.labels[uiLanguage]} {t.activities.selectedPromptPrefix}{' '}
            {matchLang === 'kn'
              ? t.activities.selectedPromptMidKn
              : t.activities.selectedPromptMidHi}{' '}
            {selectedPicture.labels.en.toLowerCase()}.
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
  // GAME B: VISUAL MATH LAB (5 Progressive Problems)
  // =========================================================================
  const nextPuzzleIdx = (puzzleIdx + 1) % MATH_PUZZLES.length;
  const activeCountLimit = currentPuzzle.totalCount - (currentPuzzle.subtractCount || 0);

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

        {/* Problem Queue Pills */}
        <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5">
          {MATH_PUZZLES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPuzzle(idx)}
              className={`min-h-[44px] min-w-[44px] shrink-0 px-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                puzzleIdx === idx
                  ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#111827] dark:text-slate-300 dark:border-[#334155]'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.activities.mathEyebrowPrefix} / {t.home.classes[currentPuzzle.grade].toUpperCase()} ·{' '}
          {t.activities.mathProblemOf} {puzzleIdx + 1}/{MATH_PUZZLES.length}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {currentPuzzle.title[uiLanguage]}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
          {currentPuzzle.subtitle[uiLanguage]}
        </p>
      </div>

      {/* Visual Tray */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {Array.from({ length: currentPuzzle.totalCount }, (_, i) => i + 1).map((num) => {
            const isFaded =
              typeof currentPuzzle.subtractCount === 'number' && num > activeCountLimit;
            const counted = countedIndices.includes(num);
            const showPlusGap =
              typeof currentPuzzle.splitAfter === 'number' && num === currentPuzzle.splitAfter + 1;

            return (
              <React.Fragment key={num}>
                {showPlusGap && (
                  <span className="text-xl font-extrabold text-[#064E3B] dark:text-[#6EE7B7] px-1">
                    +
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (!isFaded) {
                      setCountedIndices((prev) =>
                        prev.includes(num) ? prev : [...prev, num]
                      );
                    }
                  }}
                  aria-label={`Item ${num}`}
                  className={`w-[58px] h-[58px] sm:w-[72px] sm:h-[72px] rounded-2xl border flex flex-col items-center justify-center p-1.5 transition-colors ${
                    isFaded
                      ? 'bg-slate-100 border-slate-300 opacity-40 line-through dark:bg-slate-800 dark:border-slate-700 cursor-default'
                      : counted
                      ? 'bg-[#FEF3C7] dark:bg-[#292214] border-2 border-[#064E3B] dark:border-[#6EE7B7] cursor-pointer'
                      : 'bg-[#FEF3C7] dark:bg-[#292214] border-[#FDE68A] dark:border-[#92400E]/60 cursor-pointer'
                  }`}
                >
                  {currentPuzzle.kind === 'mango' && (
                    <MangoSvg className="w-8 h-8 sm:w-10 sm:h-10" />
                  )}
                  {currentPuzzle.kind === 'apple' && (
                    <AppleSvg className="w-8 h-8 sm:w-10 sm:h-10" />
                  )}
                  {currentPuzzle.kind === 'banana' && (
                    <BananaSvg className="w-8 h-8 sm:w-10 sm:h-10" />
                  )}
                  {counted && !isFaded && (
                    <span className="text-[11px] font-extrabold text-[#064E3B] dark:text-[#6EE7B7] leading-none">
                      {num}
                    </span>
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* CHOOSE YOUR ANSWER */}
        <div className="mt-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
            {t.activities.chooseAnswerLabel}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {currentPuzzle.options.map((num) => {
              const isCorrectSelected = mathSolved && num === currentPuzzle.answer;
              const isWrongSelected =
                selectedMathAnswer === num && num !== currentPuzzle.answer;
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
                      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A]'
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
              <strong>{t.activities.hintTitle}</strong> — {currentPuzzle.hintBody[uiLanguage]}
            </div>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {mathWrong && (
        <div className="rounded-2xl border-2 border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] dark:bg-[#2E2514] dark:border-[#F59E0B] dark:text-[#FDE68A] p-4 text-sm font-bold">
          {t.kidsUi.warmTryAgain}
        </div>
      )}

      {mathSolved && (
        <div className="rounded-2xl border-[1.5px] border-[#064E3B] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#0F2922] dark:border-[#10B981] dark:text-[#6EE7B7] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold leading-[1.6]">
            <Star className="w-4 h-4 shrink-0" />
            <span>
              {t.activities.mathSuccessTitle} — {currentPuzzle.successBody[uiLanguage]}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectPuzzle(nextPuzzleIdx)}
              className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white text-[#064E3B] border border-[#A7F3D0] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronRight className="w-3.5 h-3.5" />
              <span>{t.activities.nextProblemBtn}</span>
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
