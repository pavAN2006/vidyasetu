import React, { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, FileText, Upload, WifiOff } from 'lucide-react';
import { ContentLanguage, GradeLevel, SubjectType } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { TeacherUploadInput } from '../store/VidyaSetuContext.tsx';
import { AutoTeacherSvgPreview } from './Illustrations.tsx';

interface TeacherWorkspaceViewProps {
  t: UiTranslation;
  isOffline: boolean;
  onSubmitUpload: (input: TeacherUploadInput) => void;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];
const SUBJECTS: SubjectType[] = ['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi'];
const LANGS: ContentLanguage[] = ['en', 'kn', 'hi'];

export const TeacherWorkspaceView: React.FC<TeacherWorkspaceViewProps> = ({
  t,
  isOffline,
  onSubmitUpload,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submittedWasOffline, setSubmittedWasOffline] = useState(false);

  const [grade, setGrade] = useState<GradeLevel>('Class 2');
  const [subject, setSubject] = useState<SubjectType>('Mathematics');
  const [title, setTitle] = useState('Count with mangoes');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [language, setLanguage] = useState<ContentLanguage>('en');

  const [fileName, setFileName] = useState('count-with-mangoes.html');
  const [sizeKb, setSizeKb] = useState(68);
  const [fileError, setFileError] = useState<string | null>(null);
  const [activityType, setActivityType] = useState<'counting' | 'match' | 'reading'>('counting');
  const [prompt, setPrompt] = useState('Count the mangoes in Asha’s basket.');
  const [lessonText, setLessonText] = useState(
    'Asha has mangoes in a basket. Touch each mango once as you say its number: 1, 2, 3.'
  );
  const [correctAnswer, setCorrectAnswer] = useState('3');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    if (kb >= 5120) {
      setFileError(t.teacher.fileTooLargeError);
      return;
    }
    setFileError(null);
    setFileName(file.name);
    setSizeKb(kb);
  };

  const handleUseSampleFile = () => {
    setFileError(null);
    setFileName('count-with-mangoes.html');
    setSizeKb(68);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStep1Next = () => {
    if (!title.trim()) {
      setTitleError(t.teacher.titleRequiredError);
      return;
    }
    setTitleError(null);
    setStep(2);
  };

  const handleFinalSubmit = () => {
    if (!title.trim()) {
      setStep(1);
      setTitleError(t.teacher.titleRequiredError);
      return;
    }
    onSubmitUpload({
      grade,
      subject,
      title,
      language,
      fileName,
      sizeKb,
      activityType,
      prompt,
      lessonText,
      correctAnswer,
    });
    setSubmittedWasOffline(isOffline);
    setSubmitted(true);
  };

  const handleStartAnother = () => {
    setSubmitted(false);
    setStep(1);
    setTitleError(null);
    setFileError(null);
  };

  const is2G3GSafe = sizeKb < 500;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
          {t.teacher.eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] font-bold text-[#0F172A] dark:text-white leading-tight">
          {t.teacher.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">{t.teacher.subtitle}</p>
      </div>

      {/* 3-Step Horizontal Stepper Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {t.teacher.steps.map((label, idx) => {
          const stepNum = (idx + 1) as 1 | 2 | 3;
          const isCurrent = !submitted && step === stepNum;
          const isCompleted = submitted || step > stepNum;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (!submitted) {
                  if (stepNum > 1 && !title.trim()) {
                    setTitleError(t.teacher.titleRequiredError);
                    setStep(1);
                    return;
                  }
                  setStep(stepNum);
                }
              }}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold text-left border cursor-pointer transition-colors indic-safe ${
                isCurrent
                  ? 'bg-[#064E3B] text-white border-[#064E3B] dark:bg-[#67E8F9] dark:text-[#0F172A] dark:border-[#67E8F9]'
                  : isCompleted
                  ? 'bg-[#E6F4EE] text-[#064E3B] border-[#A7F3D0] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
                  : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#111827] dark:text-slate-300 dark:border-[#334155]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* CONFIRMATION SCREEN */}
      {submitted ? (
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-lg text-xs font-bold indic-safe ${
                submittedWasOffline
                  ? 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A]'
                  : 'bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7]'
              }`}
            >
              {submittedWasOffline ? t.teacher.confirmQueuedBadge : t.teacher.confirmSyncedBadge}
            </span>
          </div>

          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
            {submittedWasOffline ? t.teacher.confirmQueuedTitle : t.teacher.confirmSyncedTitle}
          </h2>

          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-4 text-sm font-semibold text-[#334155] dark:text-slate-200">
            {title} · {t.home.classes[grade]} · {t.home.subjects[subject]} ·{' '}
            {t.contentLanguages[language]} · <span className="font-mono-tabular">{sizeKb} KB</span>
          </div>

          <button
            type="button"
            onClick={handleStartAnother}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold cursor-pointer indic-safe"
          >
            {t.teacher.startAnother}
          </button>
        </div>
      ) : step === 1 ? (
        /* STEP 01 */
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
                {t.teacher.gradeLabel}
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value as GradeLevel)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {t.home.classes[g]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
                {t.teacher.subjectLabel}
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as SubjectType)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {t.home.subjects[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
              {t.teacher.titleLabel}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim()) setTitleError(null);
              }}
              className={`w-full min-h-[48px] px-3.5 rounded-xl border bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white ${
                titleError ? 'border-[#EF4444]' : 'border-[#E2E8F0] dark:border-[#334155]'
              }`}
            />
            {titleError && (
              <p className="mt-1.5 text-xs font-semibold text-[#991B1B] dark:text-rose-300">
                {titleError}
              </p>
            )}
          </div>

          <div>
            <p className="text-xs font-bold text-[#475569] dark:text-slate-300 mb-2">
              {t.teacher.languageLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {LANGS.map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    aria-pressed={active}
                    className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer whitespace-nowrap indic-safe ${
                      active
                        ? 'bg-[#E6F4EE] text-[#064E3B] border-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                    }`}
                  >
                    {t.contentLanguages[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleStep1Next}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <span>{t.teacher.nextStep}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      ) : step === 2 ? (
        /* STEP 02 */
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-6 space-y-4">
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-[#0F172A] dark:text-white font-mono-tabular">
                  {fileName}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                    is2G3GSafe
                      ? 'bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7]'
                      : 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A]'
                  }`}
                >
                  {is2G3GSafe ? t.teacher.safeBadge : t.teacher.largeBadge}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400 font-mono-tabular">
                {sizeKb} KB · {t.teacher.fileLimitText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept=".html,.htm,.txt,.pdf,.svg"
              />
              <button
                type="button"
                onClick={handleUseSampleFile}
                className="min-h-[48px] px-3.5 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#475569] dark:text-slate-300 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap indic-safe"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{t.teacher.useSampleFile}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-[#064E3B] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap indic-safe"
              >
                <Upload className="w-3.5 h-3.5 shrink-0" />
                <span>{t.teacher.replaceFile}</span>
              </button>
            </div>
          </div>

          {fileError && (
            <div className="rounded-xl border border-[#EF4444] bg-[#FEE2E2] text-[#991B1B] p-3 text-xs font-semibold">
              {fileError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
              {t.teacher.activityTypeLabel}
            </label>
            <select
              value={activityType}
              onChange={(e) =>
                setActivityType(e.target.value as 'counting' | 'match' | 'reading')
              }
              className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white"
            >
              <option value="counting">{t.teacher.activityTypes.counting}</option>
              <option value="match">{t.teacher.activityTypes.match}</option>
              <option value="reading">{t.teacher.activityTypes.reading}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
              {t.teacher.lessonTextLabel}
            </label>
            <textarea
              rows={3}
              value={lessonText}
              onChange={(e) => setLessonText(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-3.5 text-sm font-medium text-[#0F172A] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
                {t.teacher.promptLabel}
              </label>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#475569] dark:text-slate-300 mb-1.5">
                {t.teacher.correctAnswerLabel}
              </label>
              <input
                type="text"
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-sm font-semibold text-[#0F172A] dark:text-white"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-sm font-semibold text-[#334155] dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>{t.teacher.backStep}</span>
            </button>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <span>{t.teacher.nextStep}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      ) : (
        /* STEP 03 */
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-6 space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#6EE7B7]">
              {t.teacher.previewEyebrow}
            </p>
            <AutoTeacherSvgPreview
              title={title}
              grade={grade}
              subject={subject}
              language={language}
              sizeKb={sizeKb}
              activityType={activityType}
            />
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">{title}</p>
            <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
              {t.home.classes[grade]} · {t.home.subjects[subject]} ·{' '}
              {t.contentLanguages[language]} ·{' '}
              <span className="font-mono-tabular">{sizeKb} KB</span>
            </p>
          </div>

          {isOffline ? (
            <div className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] text-[#92400E] dark:bg-[#292214] dark:text-[#FDE68A] p-3.5 flex items-center gap-2 text-xs font-semibold">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>{t.teacher.offlineSubmitNotice}</span>
            </div>
          ) : (
            <div className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7] p-3.5 text-xs font-semibold">
              {t.teacher.syncedSubmitNotice}
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-sm font-semibold text-[#334155] dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>{t.teacher.backStep}</span>
            </button>

            <button
              type="button"
              onClick={handleFinalSubmit}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>{t.teacher.submitUpload}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
