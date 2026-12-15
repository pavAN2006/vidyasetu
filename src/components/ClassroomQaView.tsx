import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, WifiOff } from 'lucide-react';
import { GradeLevel, QaQuestion } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';

interface ClassroomQaViewProps {
  t: UiTranslation;
  isOffline: boolean;
  selectedClass: GradeLevel;
  questions: QaQuestion[];
  onAddQuestion: (text: string, grade: GradeLevel, subjectLabel: string) => void;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

export const ClassroomQaView: React.FC<ClassroomQaViewProps> = ({
  t,
  isOffline,
  selectedClass,
  questions,
  onAddQuestion,
}) => {
  const [questionInput, setQuestionInput] = useState('');
  const [questionGrade, setQuestionGrade] = useState<GradeLevel>(selectedClass);
  const [questionSubject, setQuestionSubject] = useState('Maths');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    onAddQuestion(questionInput, questionGrade, questionSubject);
    setQuestionInput('');
  };

  const renderStatusPill = (status: QaQuestion['status']) => {
    if (status === 'answered') {
      return (
        <span className="px-3 py-1 rounded-lg bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7] text-xs font-bold whitespace-nowrap indic-safe">
          {t.qa.statusAnswered}
        </span>
      );
    }
    if (status === 'waiting') {
      return (
        <span className="px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] text-xs font-bold whitespace-nowrap indic-safe">
          {t.qa.statusWaiting}
        </span>
      );
    }
    return (
      <span className="px-3 py-1 rounded-lg bg-[#F1F5F9] text-[#475569] dark:bg-[#1E293B] dark:text-slate-300 text-xs font-bold whitespace-nowrap indic-safe">
        {t.qa.statusQueued}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.qa.eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.qa.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.qa.subtitle}</p>
      </div>

      {/* Offline / Synced Notice Banner */}
      {isOffline ? (
        <div className="rounded-2xl bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] dark:bg-[#292214] dark:text-[#FDE68A] dark:border-[#92400E]/50 p-4 flex items-center gap-2.5 text-sm font-semibold">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>{t.qa.offlineNotice}</span>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#E6F4EE] text-[#065F46] border border-[#A7F3D0] dark:bg-[#0F2922] dark:text-[#6EE7B7] dark:border-[#10B981]/50 p-4 text-sm font-semibold">
          {t.qa.syncedNotice}
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-3">
        {questions.map((item) => {
          const hasAnswer = item.status === 'answered' && Boolean(item.answerText);
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5"
            >
              <div
                role={hasAnswer ? 'button' : undefined}
                tabIndex={hasAnswer ? 0 : undefined}
                onClick={() => {
                  if (hasAnswer) {
                    setExpandedId(isExpanded ? null : item.id);
                  }
                }}
                onKeyDown={(e) => {
                  if (hasAnswer && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setExpandedId(isExpanded ? null : item.id);
                  }
                }}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  hasAnswer ? 'cursor-pointer' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                      {item.question}
                    </h2>
                    {hasAnswer &&
                      (isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#064E3B] dark:text-[#6EE7B7] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                      ))}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    {t.home.classes[item.grade]} · {item.subjectLabel}
                  </p>
                </div>

                <div className="shrink-0">{renderStatusPill(item.status)}</div>
              </div>

              {hasAnswer && isExpanded && (
                <div className="mt-3 rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] dark:bg-[#0F2922] dark:border-[#10B981]/50 p-3.5 text-sm text-[#064E3B] dark:text-emerald-100 leading-[1.6]">
                  <p className="text-xs font-bold uppercase tracking-wider mb-1">
                    {t.qa.teacherAnswerLabel}
                  </p>
                  <p>{item.answerText}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Your Question Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
            {t.qa.yourQuestionHeading}
          </h2>
          <div className="flex items-center gap-2">
            <select
              aria-label={t.teacher.gradeLabel}
              value={questionGrade}
              onChange={(e) => setQuestionGrade(e.target.value as GradeLevel)}
              className="min-h-[40px] px-3 py-1 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-white"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {t.home.classes[g]}
                </option>
              ))}
            </select>
            <select
              aria-label={t.teacher.subjectLabel}
              value={questionSubject}
              onChange={(e) => setQuestionSubject(e.target.value)}
              className="min-h-[40px] px-3 py-1 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-white"
            >
              <option value="Maths">{t.home.subjects.Mathematics.name}</option>
              <option value="EVS">{t.home.subjects.EVS.name}</option>
              <option value="English">{t.home.subjects.English.name}</option>
              <option value="ಕನ್ನಡ">{t.home.subjects.Kannada.name}</option>
              <option value="हिन्दी">{t.home.subjects.Hindi.name}</option>
            </select>
          </div>
        </div>

        <textarea
          rows={3}
          value={questionInput}
          onChange={(e) => setQuestionInput(e.target.value)}
          placeholder={t.qa.placeholder}
          aria-label={t.qa.yourQuestionHeading}
          className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-3.5 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#064E3B]"
        />

        <button
          type="submit"
          disabled={!questionInput.trim()}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50 indic-safe"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{t.qa.saveQuestion}</span>
        </button>
      </form>
    </div>
  );
};
