import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, RotateCcw, Star } from 'lucide-react';
import { GradeLevel } from '../types.ts';

interface WordScrambleGameProps {
  selectedClass: GradeLevel;
  onBack: () => void;
  onCompleteRound: (grade: GradeLevel) => void;
}

const SCRAMBLE_ROUNDS = [
  { word: 'MANGO', scrambled: 'OGNAM', clue: 'Sweet yellow summer fruit from our orchard.' },
  { word: 'RIVER', scrambled: 'VERRI', clue: 'Flowing freshwater that reaches the sea.' },
  { word: 'PLANET', scrambled: 'LANPET', clue: 'Earth and Mars are examples of this in space.' },
  { word: 'SCHOOL', scrambled: 'LOOHCS', clue: 'A cheerful place where we read and learn together.' },
  { word: 'FLOWER', scrambled: 'WROELF', clue: 'Bees visit this colorful part of a plant for nectar.' },
];

export const WordScrambleGame: React.FC<WordScrambleGameProps> = ({
  selectedClass,
  onBack,
  onCompleteRound,
}) => {
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [showClue, setShowClue] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [awarded, setAwarded] = useState(false);

  const round = SCRAMBLE_ROUNDS[idx];

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.trim().toUpperCase() === round.word) {
      setStatus('correct');
      if (!awarded) {
        setAwarded(true);
        onCompleteRound(selectedClass);
      }
    } else {
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % SCRAMBLE_ROUNDS.length);
    setGuess('');
    setShowClue(false);
    setStatus('idle');
    setAwarded(false);
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#ECFDF5] text-[#059669] border-2 border-[#059669] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer active:scale-95"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Games</span>
      </button>

      <div className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-6 space-y-5 text-center">
        <p className="text-[11px] font-black uppercase tracking-wider text-[#7C3AED] dark:text-[#DDD6FE]">
          Word Scramble & Riddle · Round {idx + 1} / {SCRAMBLE_ROUNDS.length}
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {round.scrambled.split('').map((ch, i) => (
            <span
              key={`${ch}-${i}`}
              className="w-12 h-12 rounded-2xl bg-[#EDE9FE] dark:bg-[#251B3A] border-2 border-[#7C3AED] border-b-4 text-xl font-black text-[#5B21B6] dark:text-[#DDD6FE] flex items-center justify-center"
            >
              {ch}
            </span>
          ))}
        </div>

        <form onSubmit={handleCheck} className="max-w-sm mx-auto space-y-3">
          <input
            type="text"
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              setStatus('idle');
            }}
            placeholder="Type the unscrambled word..."
            className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E2E8F0] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#141923] text-center text-base font-black uppercase tracking-widest text-[#0F172A] dark:text-white"
          />

          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowClue((c) => !c)}
              className="min-h-[46px] px-4 py-2 rounded-2xl bg-[#FEF3C7] text-[#92400E] border-2 border-[#F59E0B] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showClue ? 'Hide Clue' : 'Show Clue'}</span>
            </button>
            <button
              type="submit"
              className="min-h-[46px] px-6 py-2 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-xs font-black cursor-pointer active:scale-95"
            >
              Check Word
            </button>
          </div>
        </form>

        {showClue && (
          <p className="rounded-2xl bg-[#FEF3C7] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A] p-3 text-xs font-bold max-w-md mx-auto">
            Clue: {round.clue}
          </p>
        )}

        {status === 'wrong' && (
          <p className="rounded-2xl border-2 border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] p-3 text-xs font-bold max-w-md mx-auto">
            Almost! Try rearranging the letters or tap Show Clue.
          </p>
        )}

        {status === 'correct' && (
          <div className="rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2B22] dark:text-[#6EE7B7] p-4 max-w-md mx-auto space-y-2">
            <p className="text-sm font-black inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              <span>Awesome! The word is {round.word}! +1 Star</span>
            </p>
            <div>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#059669] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
              >
                {idx + 1 < SCRAMBLE_ROUNDS.length ? (
                  <>
                    <span>Next Riddle</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Again</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
