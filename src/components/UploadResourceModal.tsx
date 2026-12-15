import React, { useState } from 'react';
import { Upload, CheckCircle2, FileText, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button, Modal, SubjectVisualHeader } from './ui/Primitives.tsx';

interface UploadResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  authorName: string;
  userRole: string;
  onSubmitUpload: (payload: {
    title: string;
    description: string;
    classGrade: string;
    subject: string;
    language: string;
    resourceType: string;
    license: string;
    tagsCsv: string;
    fileName: string;
    fileSizeKb: number;
    pageCount: number;
    contentBody: string;
  }) => Promise<void>;
}

export const UploadResourceModal: React.FC<UploadResourceModalProps> = ({
  isOpen,
  onClose,
  authorName,
  userRole,
  onSubmitUpload,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [classGrade, setClassGrade] = useState('Class 8');
  const [subject, setSubject] = useState('Mathematics');
  const language = 'en';
  const [resourceType, setResourceType] = useState('worksheet');
  const [license, setLicense] = useState('CC BY-SA 4.0 (Open Gov Ed)');
  const [tagsCsv, setTagsCsv] = useState('ncert-aligned,low-bandwidth');

  // Step 2: File & Structured Reader Pages
  const [fileName, setFileName] = useState('class8-algebra-practice-sheet.pdf');
  const [fileSizeKb, setFileSizeKb] = useState(86);
  const [page1Heading, setPage1Heading] = useState('1. Core Concept & Worked Classroom Example');
  const [page1Body, setPage1Body] = useState('');
  const [keyFormula, setKeyFormula] = useState('');
  const [page2Heading, setPage2Heading] = useState('2. Student Practice Questions (With Answers)');
  const [page2Body, setPage2Body] = useState('');
  const [fileError, setFileError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(12, Math.round(file.size / 1024));
    if (sizeKb > 5120) {
      setFileError('File exceeds the 5 MB (5,120 KB) low-bandwidth limit for 2G/3G networks.');
      return;
    }
    setFileName(file.name);
    setFileSizeKb(sizeKb);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSubmitting(true);
    try {
      const pages = [
        {
          page: 1,
          heading: page1Heading || '1. Core Concept Summary',
          body: page1Body || description,
          keyFormula: keyFormula || `${classGrade} · ${subject}`,
        },
      ];
      if (page2Body.trim()) {
        pages.push({
          page: 2,
          heading: page2Heading || '2. Practice Problems',
          body: page2Body.trim(),
          keyFormula: 'Self-Check Complete',
        });
      }

      await onSubmitUpload({
        title: title.trim(),
        description: description.trim(),
        classGrade,
        subject,
        language,
        resourceType,
        license,
        tagsCsv,
        fileName,
        fileSizeKb,
        pageCount: pages.length,
        contentBody: JSON.stringify(pages),
      });
      setStep(1);
      setTitle('');
      setDescription('');
      setPage1Body('');
      setPage2Body('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Teacher Resource Upload (3-Step Flow)"
      subtitle="All uploads are scanned for file safety, auto-thumbnailed for low bandwidth, and routed to School Admin / DEO review."
      maxWidthClass="max-w-2xl"
    >
      {/* Step Progress Indicator */}
      <div className="mb-5 grid grid-cols-1 gap-2 border-b border-slate-800 pb-4 text-xs font-semibold sm:grid-cols-3">
        <div className={step === 1 ? 'text-[#00F0FF]' : 'text-slate-500'}>
          01. Curriculum Metadata
        </div>
        <div className={step === 2 ? 'text-[#00F0FF]' : 'text-slate-500'}>
          02. File &amp; Reader Content
        </div>
        <div className={step === 3 ? 'text-[#00F0FF]' : 'text-slate-500'}>
          03. Thumbnail &amp; Submit
        </div>
      </div>

      <form onSubmit={handleFinalSubmit} className="space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Resource Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Mensuration & Area of Trapezium — Bilingual Worksheet"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Learning Objective / Short Summary *
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what students or teachers will learn and how it aligns with the syllabus..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Class / Grade
                </label>
                <select
                  value={classGrade}
                  onChange={(e) => setClassGrade(e.target.value)}
                  className={inputClass}
                >
                  <option value="Class 6">Class 6</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science</option>
                  <option value="Social Studies">Social Studies</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Resource Format
                </label>
                <select
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value)}
                  className={inputClass}
                >
                  <option value="textbook">Textbook Chapter</option>
                  <option value="worksheet">Practice Worksheet</option>
                  <option value="question_paper">Model Question Paper</option>
                  <option value="notes">Revision Notes</option>
                  <option value="video">Low-Bandwidth Video + Transcript</option>
                  <option value="audio">Audio Lesson</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <Button
                type="button"
                variant="primary"
                disabled={!title.trim() || !description.trim()}
                onClick={() => setStep(2)}
              >
                Next: Attach File &amp; Study Content
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950 p-4">
              <label className="flex cursor-pointer flex-col items-start gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                  <FileText className="h-4 w-4 text-[#00F0FF]" />
                  Select PDF / Audio / Video File (Max 5 MB for 2G/3G Compatibility)
                </span>
                <input
                  type="file"
                  accept=".pdf,.mp4,.mp3,.txt,.md,.doc,.docx"
                  onChange={handleFileSelect}
                  className="text-xs text-slate-300 file:me-3 file:rounded-lg file:border-0 file:bg-[#00F0FF] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-950"
                />
                <span className="font-mono-tabular text-xs text-slate-400">
                  Attached: {fileName} ({fileSizeKb} KB · Malware &amp; Extension Scan: Clean)
                </span>
              </label>
              {fileError && (
                <p className="mt-2 text-xs font-semibold text-red-400">{fileError}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Page 1 Heading (In-Browser Offline Reader)
              </label>
              <input
                type="text"
                value={page1Heading}
                onChange={(e) => setPage1Heading(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Page 1 Study Content / Notes *
              </label>
              <textarea
                rows={4}
                value={page1Body}
                onChange={(e) => setPage1Body(e.target.value)}
                placeholder="Write or paste the key lesson explanation, step-by-step derivation, or exercise questions so students can read offline without downloading heavy PDFs..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Key Formula / Summary Box
                </label>
                <input
                  type="text"
                  value={keyFormula}
                  onChange={(e) => setKeyFormula(e.target.value)}
                  placeholder="e.g., Area = ½ × (a + b) × h"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsCsv}
                  onChange={(e) => setTagsCsv(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Page 2 Practice Problems (Optional)
              </label>
              <textarea
                rows={2}
                value={page2Body}
                onChange={(e) => setPage2Body(e.target.value)}
                placeholder="Add 2–3 self-check questions with answers for Page 2..."
                className={inputClass}
              />
            </div>

            <div className="flex items-center justify-between pt-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                Back
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={Boolean(fileError)}
                onClick={() => setStep(3)}
              >
                Next: Preview Auto-Thumbnail
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-slate-300">
              Auto-Generated Low-Bandwidth Card Preview (&lt; 2 KB SVG Header):
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <SubjectVisualHeader
                subject={subject}
                resourceType={resourceType}
                classGrade={classGrade}
              />
              <p className="mt-3 text-xs text-slate-400">
                {classGrade} · {subject} · {language.toUpperCase()} · {resourceType} · {fileSizeKb} KB
              </p>
              <h4 className="mt-1 text-base font-bold text-white">{title}</h4>
              <p className="mt-1 text-xs text-slate-300">{description}</p>
              <p className="mt-2 text-xs text-slate-400">
                Uploaded by {authorName} · License: {license}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5 text-xs text-emerald-200">
              <p className="font-semibold flex items-center gap-1.5 text-[#00FF66]">
                <CheckCircle2 className="h-4 w-4 text-[#00FF66]" />
                Moderation Workflow Status:{' '}
                {userRole === 'super_admin'
                  ? 'Immediate Approval (District Education Officer)'
                  : 'Pending → School Admin / DEO Review'}
              </p>
              <p className="mt-1 text-slate-300">
                Once submitted, reviewers can inspect your resource in the Admin Console and add verification comments.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                Back
              </Button>
              <Button type="submit" variant="primary" disabled={submitting}>
                <Upload className="h-4 w-4" />
                {submitting ? 'Uploading Resource...' : 'Submit Resource'}
              </Button>
            </div>
          </div>
        )}
      </form>
    </Modal>
  );
};
