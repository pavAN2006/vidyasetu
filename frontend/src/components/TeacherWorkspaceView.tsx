import React, { useRef, useState } from 'react';
import { Camera, Check, ChevronLeft, ChevronRight, FileText, Languages, Sparkles, Upload } from 'lucide-react';
import { ContentLanguage, GradeLevel, QuestionItem, SubjectType, UiLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { TeacherUploadInput } from '../store/VidyaSetuContext.tsx';
import { runAiTask } from '../lib/aiRouter.ts';
import { AutoTeacherSvgPreview } from './Illustrations.tsx';

interface TeacherWorkspaceViewProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  questions: QuestionItem[];
  onAnswerQuestion?: (id: string, answerText: string) => void;
  onSubmitUpload: (input: TeacherUploadInput) => void;
}

const GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];
const SUBJECTS: SubjectType[] = ['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi'];
const LANGS: ContentLanguage[] = ['en', 'kn', 'hi'];

export const TeacherWorkspaceView: React.FC<TeacherWorkspaceViewProps> = ({
  t,
  uiLanguage,
  questions,
  onAnswerQuestion,
  onSubmitUpload,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedPdfFile, setSelectedPdfFile] = useState<File | null>(null);
  const [uploadResultNote, setUploadResultNote] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [aiStatus, setAiStatus] = useState<string | null>(null);
  const [isAiBusy, setIsAiBusy] = useState(false);
  const [doubtClusters, setDoubtClusters] = useState<Array<{ topic: string; count: number; sample: string }>>([]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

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
    setSelectedPdfFile(file.name.toLowerCase().endsWith('.pdf') ? file : null);
  };

  const handleUseSampleFile = () => {
    setFileError(null);
    setFileName('count-with-mangoes.html');
    setSizeKb(68);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDraftWithAi = async () => {
    setIsAiBusy(true);
    setAiStatus(null);
    const res = await runAiTask<{
      title: string;
      lessonText: string;
      prompt: string;
      correctAnswer: string;
    }>('draft_lesson', uiLanguage, { grade, subject, title }, false);
    setTitle(res.data.title || title);
    setLessonText(res.data.lessonText || lessonText);
    setPrompt(res.data.prompt || prompt);
    setCorrectAnswer(res.data.correctAnswer || correctAnswer);
    setTitleError(null);
    setAiStatus(`${res.tierLabel}`);
    setIsAiBusy(false);
  };

  const handleTranslateDraft = async () => {
    setIsAiBusy(true);
    const res = await runAiTask<{ title: string; lessonText: string; prompt: string }>(
      'translate',
      uiLanguage,
      { title, lessonText, prompt, targetLang: language },
      false
    );
    setTitle(res.data.title || title);
    setLessonText(res.data.lessonText || lessonText);
    setPrompt(res.data.prompt || prompt);
    setAiStatus(`${res.tierLabel}`);
    setIsAiBusy(false);
  };

  const handleScanPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsAiBusy(true);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 640;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        const estKb = Math.max(12, Math.round((dataUrl.length * 0.75) / 1024));
        setFileName(file.name.replace(/\.[^.]+$/, '.jpg'));
        setSizeKb(estKb);
        void runAiTask<{
          title: string;
          lessonText: string;
          prompt: string;
          correctAnswer: string;
        }>('scan_textbook', uiLanguage, { fileName: file.name, sizeKb: estKb }, false).then(
          (res) => {
            setTitle(res.data.title || title);
            setLessonText(res.data.lessonText || lessonText);
            setPrompt(res.data.prompt || prompt);
            setCorrectAnswer(res.data.correctAnswer || correctAnswer);
            setAiStatus(`${res.tierLabel} · ${estKb} KB`);
            setIsAiBusy(false);
          }
        );
      };
      img.onerror = () => setIsAiBusy(false);
      img.src = String(reader.result || '');
    };
    reader.onerror = () => setIsAiBusy(false);
    reader.readAsDataURL(file);
  };

  const handleClusterDoubts = async () => {
    setIsAiBusy(true);
    const res = await runAiTask<{
      clusters: Array<{ topic: string; count: number; sample: string }>;
    }>('cluster_doubts', uiLanguage, { questions }, false);
    setDoubtClusters(res.data.clusters || []);
    setAiStatus(res.tierLabel);
    setIsAiBusy(false);
  };

  const handleStep1Next = () => {
    if (!title.trim()) {
      setTitleError(t.teacher.titleRequiredError);
      return;
    }
    setTitleError(null);
    setStep(2);
  };

  const handleFinalSubmit = async () => {
    if (!title.trim()) {
      setStep(1);
      setTitleError(t.teacher.titleRequiredError);
      return;
    }
    setUploadResultNote(null);
    try {
      let res: Response;
      if (selectedPdfFile) {
        const form = new FormData();
        form.append('file', selectedPdfFile);
        form.append('title', title.trim());
        form.append('category', subject === 'Mathematics' ? 'Math & Puzzles' : subject === 'EVS' ? 'Curious World' : 'Storybooks');
        form.append('grade', grade);
        form.append('subject', subject);
        form.append('language', language);
        form.append('authorName', 'Class Teacher');
        form.append('description', prompt.trim() || lessonText.trim());
        res = await fetch('/api/uploads', { method: 'POST', body: form });
      } else {
        res = await fetch('/api/uploads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: title.trim(),
            category: subject === 'Mathematics' ? 'Math & Puzzles' : subject === 'EVS' ? 'Curious World' : 'Storybooks',
            grade,
            subject,
            language,
            fileName,
            sizeKb,
            authorName: 'Class Teacher',
            description: prompt.trim() || lessonText.trim(),
          }),
        });
      }
      if (res.ok) {
        const data = (await res.json()) as { fileUrl?: string; storedPath?: string };
        if (data.storedPath) {
          setUploadResultNote(`Saved to server: ${data.storedPath} (awaiting Admin approval)`);
        }
      }
    } catch {
      // Fallback when backend server is not running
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
            <span className="px-3 py-1 rounded-lg bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7] text-xs font-bold indic-safe">
              {t.teacher.confirmSyncedBadge}
            </span>
          </div>

          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
            {t.teacher.confirmSyncedTitle}
          </h2>

          {uploadResultNote && (
            <p className="text-xs font-bold text-[#059669] dark:text-[#6EE7B7] font-mono-tabular">
              {uploadResultNote}
            </p>
          )}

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isAiBusy}
                onClick={() => void handleDraftWithAi()}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 indic-safe"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{isAiBusy ? t.aiExtras.generatingLabel : t.aiExtras.draftWithAi}</span>
              </button>

              <button
                type="button"
                disabled={isAiBusy}
                onClick={() => void handleTranslateDraft()}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#0F172A] dark:text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 indic-safe"
              >
                <Languages className="w-4 h-4 shrink-0" />
                <span>{t.aiExtras.translateBtn}</span>
              </button>

              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={handleScanPhoto}
                className="hidden"
              />
              <button
                type="button"
                disabled={isAiBusy}
                onClick={() => photoInputRef.current?.click()}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#0F172A] dark:text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 indic-safe"
              >
                <Camera className="w-4 h-4 shrink-0" />
                <span>{t.aiExtras.scanPhotoBtn}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleStep1Next}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <span>{t.teacher.nextStep}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
          {aiStatus && (
            <p className="text-[11px] font-semibold text-[#064E3B] dark:text-[#6EE7B7]">
              AI: {aiStatus}
            </p>
          )}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7] p-3.5 text-xs font-semibold">
            {t.teacher.syncedSubmitNotice}
          </div>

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
              onClick={() => void handleFinalSubmit()}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#064E3B] text-white dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border dark:border-[#6EE7B7]/40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>{t.teacher.submitUpload}</span>
            </button>
          </div>
        </div>
      )}

      {/* Q&A Doubt Clustering Card */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
            {t.aiExtras.doubtClustersTitle} ({questions.length})
          </h2>
          <button
            type="button"
            disabled={isAiBusy}
            onClick={() => void handleClusterDoubts()}
            className="min-h-[48px] px-4 py-2 rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#064E3B] dark:bg-[#114B3B] dark:text-[#6EE7B7] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer indic-safe"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{t.aiExtras.clusterBtn}</span>
          </button>
        </div>

        {doubtClusters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {doubtClusters.map((c) => (
              <div
                key={c.topic}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                    {c.topic}
                  </span>
                  <span className="text-xs font-mono-tabular font-bold text-[#475569] dark:text-slate-300">
                    {c.count}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#334155] dark:text-slate-200 line-clamp-2">
                  {c.sample}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Teacher Live Q&A Reply List */}
        {onAnswerQuestion && questions.length > 0 && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
            {questions.map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] p-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0F172A] dark:text-white">{q.question}</p>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    {q.grade} · {q.status}
                  </span>
                </div>
                {q.answerText ? (
                  <p className="text-xs font-semibold text-[#059669] dark:text-[#6EE7B7]">
                    Reply: {q.answerText}
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={replyDrafts[q.id] || ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Write a helpful teacher reply..."
                      className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const text = (replyDrafts[q.id] || '').trim();
                        if (!text) return;
                        onAnswerQuestion(q.id, text);
                        setReplyDrafts((prev) => ({ ...prev, [q.id]: '' }));
                      }}
                      className="min-h-[44px] px-4 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      Send Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
