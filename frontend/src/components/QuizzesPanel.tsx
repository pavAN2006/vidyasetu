import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, Lightbulb, RotateCcw, Star, Trophy } from 'lucide-react';
import { GradeLevel } from '../types.ts';
import { STANDALONE_QUIZZES, StandaloneQuiz } from '../data/quizzes.ts';

interface QuizzesPanelProps {
  selectedClass: GradeLevel;
  onCompleteQuiz: (grade: GradeLevel, quizId: string) => void;
}

const GRADES: Array<GradeLevel | 'ALL'> = [
  'ALL',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
];

export const QuizzesPanel: React.FC<QuizzesPanelProps> = ({
  selectedClass,
  onCompleteQuiz,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'ALL'>('ALL');
  const [activeQuiz, setActiveQuiz] = useState<StandaloneQuiz | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [misses, setMisses] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const visibleQuizzes = useMemo(
    () =>
      STANDALONE_QUIZZES.filter(
        (q) => gradeFilter === 'ALL' || q.grade === gradeFilter
      ),
    [gradeFilter]
  );

  const startQuiz = (quiz: StandaloneQuiz) => {
    setActiveQuiz(quiz);
    setQIdx(0);
    setMisses(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  if (activeQuiz) {
    const current = activeQuiz.questions[qIdx];
    const isCorrect = selectedOpt === current.correctAnswer;

    const handlePick = (opt: string) => {
      if (isCorrect) return;
      setSelectedOpt(opt);
      if (opt === current.correctAnswer) {
        if (misses === 0) setScore((s) => s + 1);
      } else {
        setMisses((m) => m + 1);
      }
    };

    const handleNext = () => {
      if (qIdx + 1 < activeQuiz.questions.length) {
        setQIdx((i) => i + 1);
        setSelectedOpt(null);
        setMisses(0);
      } else {
        setFinished(true);
        onCompleteQuiz(activeQuiz.grade, activeQuiz.id);
      }
    };

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setActiveQuiz(null)}
          className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#ECFDF5] text-[#059669] border-2 border-[#059669] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to all quizzes</span>
        </button>

        {finished ? (
          <div className="rounded-3xl bg-[#ECFDF5] dark:bg-[#0F2B22] border-2 border-[#059669] border-b-4 p-6 text-center space-y-3">
            <Trophy className="w-12 h-12 mx-auto text-[#F59E0B]" />
            <h2 className="text-2xl font-black text-[#065F46] dark:text-[#6EE7B7]">
              Quiz Complete!
            </h2>
            <p className="text-sm font-bold text-[#065F46] dark:text-emerald-100">
              You scored {score} / {activeQuiz.questions.length} on your first try and earned +1 Star!
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => startQuiz(activeQuiz)}
                className="min-h-[48px] px-4 py-2 rounded-2xl bg-white text-[#059669] border-2 border-[#059669] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveQuiz(null)}
                className="min-h-[48px] px-5 py-2 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-xs font-extrabold cursor-pointer"
              >
                More Quizzes
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#059669] dark:text-[#6EE7B7]">
              <span>
                {activeQuiz.grade} · {activeQuiz.subject}
              </span>
              <span>
                Question {qIdx + 1} of {activeQuiz.questions.length}
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#059669] transition-all"
                style={{
                  width: `${Math.round(((qIdx + (isCorrect ? 1 : 0)) / activeQuiz.questions.length) * 100)}%`,
                }}
              />
            </div>

            <h2 className="text-xl font-black text-[#0F172A] dark:text-white leading-snug">
              {current.prompt}
            </h2>

            <div className="space-y-2.5">
              {current.options.map((opt) => {
                const picked = selectedOpt === opt;
                const right = isCorrect && opt === current.correctAnswer;
                const wrong = picked && opt !== current.correctAnswer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePick(opt)}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 border-b-4 text-left text-sm font-extrabold flex items-center justify-between cursor-pointer active:scale-95 transition-all ${
                      right
                        ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46] dark:bg-[#0F2B22] dark:text-[#6EE7B7]'
                        : wrong
                        ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A]'
                        : 'bg-[#FAF9F5] border-[#E2E8F0] text-[#0F172A] hover:border-[#059669] dark:bg-[#141923] dark:border-slate-700 dark:text-white'
                    }`}
                  >
                    <span>{opt}</span>
                    {right && <CheckCircle2 className="w-5 h-5 text-[#059669]" />}
                  </button>
                );
              })}
            </div>

            {misses >= 1 && !isCorrect && (
              <div className="rounded-2xl border-2 border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] dark:bg-[#2E2514] dark:text-[#FDE68A] p-3.5 text-xs font-bold flex items-start gap-2">
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {misses >= 2
                    ? `Socratic Clue: ${current.hint}`
                    : 'Good try! Think carefully and try one more time.'}
                </span>
              </div>
            )}

            {isCorrect && (
              <div className="rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2B22] dark:text-[#6EE7B7] p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                  <span>{current.explanation}</span>
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 py-2 rounded-2xl bg-[#059669] text-white border-b-2 border-[#047857] text-xs font-black cursor-pointer"
                >
                  {qIdx + 1 < activeQuiz.questions.length ? 'Next Question →' : 'Finish Quiz'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pb-1">
        {GRADES.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGradeFilter(g)}
            className={`min-h-[44px] shrink-0 px-3.5 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer active:scale-95 whitespace-nowrap ${
              gradeFilter === g
                ? 'bg-[#059669] text-white border-[#047857]'
                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#1B2230] dark:text-slate-300 dark:border-slate-700'
            }`}
          >
            {g === 'ALL' ? `All (${STANDALONE_QUIZZES.length})` : g}
          </button>
        ))}
        {gradeFilter === 'ALL' && (
          <span className="shrink-0 text-xs font-bold text-[#64748B] dark:text-slate-400 ml-1 whitespace-nowrap">
            Default: {selectedClass}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleQuizzes.map((qz) => (
          <div
            key={qz.id}
            className="rounded-3xl bg-white dark:bg-[#1B2230] border-2 border-[#E2E8F0] dark:border-slate-700 border-b-4 p-5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-black">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#075985] border border-[#0284C7]">
                  {qz.grade}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[#475569] dark:text-slate-300">
                  {qz.subject}
                </span>
              </div>
              <h3 className="text-base font-black text-[#0F172A] dark:text-white leading-snug">
                {qz.title}
              </h3>
              <p className="text-xs font-bold text-[#64748B] dark:text-slate-400">
                {qz.questions.length} interactive questions · +1 Star
              </p>
            </div>
            <button
              type="button"
              onClick={() => startQuiz(qz)}
              className="w-full min-h-[46px] px-4 py-2 rounded-2xl bg-[#059669] text-white border-b-4 border-[#047857] text-xs font-black cursor-pointer active:scale-95"
            >
              Start Quiz →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
