import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Bookmark,
  WifiOff,
  Share2,
  Flag,
  Volume2,
  Play,
  Pause,
  Check,
  QrCode,
  Printer,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import {
  ResourceItem,
  ResourcePageContent,
  BookmarkItem,
  ResourceAiSummary,
} from '../types.ts';
import { useOnlineStatus } from '../hooks/useOnlineStatus.ts';
import { Button, Modal } from './ui/Primitives.tsx';

export const LOCAL_READING_PROGRESS_KEY = 'vidyasetu_reading_progress_v1';

export interface LocalReadingProgressEntry {
  resourceId: number;
  lastPageRead: number;
  progressPercent: number;
  scrollRatio?: number;
  savedOffline: boolean;
  updatedAt: string;
  pendingSync: boolean;
}

export function readLocalProgressMap(): Record<number, LocalReadingProgressEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(LOCAL_READING_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeLocalProgressEntry(entry: LocalReadingProgressEntry): void {
  if (typeof window === 'undefined') return;
  try {
    const map = readLocalProgressMap();
    map[entry.resourceId] = entry;
    localStorage.setItem(LOCAL_READING_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors on low-end devices
  }
}

// Standalone QR Classroom Noticeboard Card Modal using qrcode.react
export const QrClassroomCardModal: React.FC<{
  resource: ResourceItem | null;
  uiLang?: 'en';
  onClose: () => void;
}> = ({ resource, onClose }) => {
  const [lanHost, setLanHost] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.origin : 'http://192.168.1.100:3000'
  );

  if (!resource) return null;
  const deepLinkUrl = `${lanHost.replace(/\/$/, '')}/?resource=${resource.id}`;

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={Boolean(resource)}
      onClose={onClose}
      title="Printable QR Classroom Card & LAN Share"
      subtitle="Print and pin this QR card on the classroom noticeboard so students on the school LAN can open the lesson directly in 1 scan."
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300">
            School Local Server / LAN Address
          </label>
          <input
            type="text"
            dir="ltr"
            value={lanHost}
            onChange={(e) => setLanHost(e.target.value)}
            placeholder="http://192.168.1.100:3000"
            className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-mono-tabular text-xs text-slate-200 text-start focus:border-[#00F0FF] focus:outline-none"
          />
        </div>

        <div className="flex flex-col items-center rounded-2xl border-2 border-slate-700 bg-slate-950 p-4 sm:p-6 text-center">
          <p className="font-mono-tabular text-[11px] font-bold text-[#00F0FF]">
            VIDYASETU CLASSROOM NOTICEBOARD QR CARD
          </p>
          <h3 className="mt-1.5 text-base sm:text-lg font-bold text-white break-words">
            {resource.title}
          </h3>
          <p className="mt-1 font-mono-tabular text-xs text-slate-300 break-words">
            {resource.classGrade} · {resource.subject} · {resource.resourceType.replace('_', ' ')} · {resource.fileSizeKb} KB
          </p>

          <div className="my-5 rounded-2xl bg-white p-3.5 shadow-md">
            <QRCodeSVG
              value={deepLinkUrl}
              size={180}
              bgColor="#FFFFFF"
              fgColor="#0A0F1D"
              level="M"
            />
          </div>

          <p className="text-xs text-slate-400 break-words">
            Author: <strong className="text-slate-200">{resource.authorName}</strong> · License: {resource.license}
          </p>
          <p className="mt-2 w-full truncate rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono-tabular text-[11px] text-[#00F0FF]">
            {deepLinkUrl}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigator.clipboard.writeText(deepLinkUrl)}
          >
            <Share2 className="h-3.5 w-3.5" />
            Copy LAN Link
          </Button>
          <Button variant="primary" size="sm" onClick={handlePrintCard}>
            <Printer className="h-4 w-4" />
            Print QR Card
          </Button>
        </div>
      </div>
    </Modal>
  );
};

interface ResourceViewerModalProps {
  resource: ResourceItem | null;
  bookmark?: BookmarkItem;
  uiLang?: 'en';
  onClose: () => void;
  onSaveProgress: (
    resourceId: number,
    page: number,
    percent: number,
    savedOffline: boolean
  ) => Promise<boolean | void> | void;
  onDownloadSheet: (resource: ResourceItem) => void;
  onReport: (resource: ResourceItem) => void;
  onShareLink: (resource: ResourceItem) => void;
}

export const ResourceViewerModal: React.FC<ResourceViewerModalProps> = ({
  resource,
  bookmark,
  onClose,
  onSaveProgress,
  onDownloadSheet,
  onReport,
  onShareLink,
}) => {
  const isOnline = useOnlineStatus();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageScrollRatio, setPageScrollRatio] = useState(1);
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isPlayingMedia, setIsPlayingMedia] = useState(false);
  const [showQrCardPanel, setShowQrCardPanel] = useState(false);
  const [syncState, setSyncState] = useState<'synced' | 'syncing' | 'offline_saved'>('synced');
  const [lastPersistedAt, setLastPersistedAt] = useState<string>('');
  const [lanIpHost, setLanIpHost] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.origin : 'http://192.168.1.100:3000'
  );

  // AI Chapter Quiz & Revision Summary State
  const [aiSummary, setAiSummary] = useState<ResourceAiSummary | null>(null);
  const [loadingAiSummary, setLoadingAiSummary] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const quizSectionRef = useRef<HTMLElement | null>(null);
  const readerRootRef = useRef<HTMLDivElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  const pages: ResourcePageContent[] = useMemo(() => {
    if (!resource) return [];
    try {
      const parsed = JSON.parse(resource.contentBody);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Fallback for plain text body
    }
    return [
      {
        page: 1,
        heading: resource.title,
        body: resource.contentBody || resource.description,
        keyFormula: `${resource.classGrade} · ${resource.subject}`,
      },
    ];
  }, [resource]);

  const totalPages = pages.length || 1;

  // Calculate the percentage of the document read combining current page and viewport scroll ratio
  const calculateDocumentReadPercent = useCallback(
    (page: number, scrollFraction: number) => {
      const clampedPage = Math.min(Math.max(1, page), totalPages);
      const clampedScroll = Math.min(Math.max(0.25, scrollFraction), 1);
      const rawPct = ((clampedPage - 1 + clampedScroll) / totalPages) * 100;
      return Math.min(100, Math.max(5, Math.round(rawPct)));
    },
    [totalPages]
  );

  // Restore reading position from localStorage (prioritizing newer local offline progress) or server bookmark
  useEffect(() => {
    if (!resource) return;
    const maxPages = pages.length || 1;
    const localMap = readLocalProgressMap();
    const localEntry = localMap[resource.id];

    let restoredPage = 1;
    let restoredScrollRatio = 1;

    if (localEntry && bookmark) {
      const localTime = new Date(localEntry.updatedAt).getTime() || 0;
      const serverTime = new Date(bookmark.updatedAt).getTime() || 0;
      if (localTime >= serverTime) {
        restoredPage = localEntry.lastPageRead;
        restoredScrollRatio = localEntry.scrollRatio ?? 1;
      } else {
        restoredPage = bookmark.lastPageRead;
      }
    } else if (localEntry) {
      restoredPage = localEntry.lastPageRead;
      restoredScrollRatio = localEntry.scrollRatio ?? 1;
    } else if (bookmark) {
      restoredPage = bookmark.lastPageRead;
    }

    const clampedPage = Math.min(Math.max(1, restoredPage), maxPages);
    setCurrentPage(clampedPage);
    setPageScrollRatio(restoredScrollRatio);

    if (localEntry) {
      setLastPersistedAt(localEntry.updatedAt);
      setSyncState(localEntry.pendingSync ? 'offline_saved' : 'synced');
    } else {
      setSyncState(isOnline ? 'synced' : 'offline_saved');
    }

    // Ensure initial reading state is recorded in localStorage immediately
    const initialPct = calculateDocumentReadPercent(clampedPage, restoredScrollRatio);
    if (!localEntry) {
      const nowIso = new Date().toISOString();
      writeLocalProgressEntry({
        resourceId: resource.id,
        lastPageRead: clampedPage,
        progressPercent: initialPct,
        scrollRatio: restoredScrollRatio,
        savedOffline: Boolean(bookmark?.savedOffline),
        updatedAt: nowIso,
        pendingSync: !isOnline,
      });
      setLastPersistedAt(nowIso);
    }

    setIsPlayingMedia(false);
    setShowQrCardPanel(false);
    setAiSummary(null);
    setSelectedAnswers({});
  }, [resource?.id, pages.length, calculateDocumentReadPercent]);

  // Listen to scroll events on the modal's scrollable viewport to dynamically calculate document read % and persist to localStorage
  useEffect(() => {
    if (!resource) return;
    const rootEl = readerRootRef.current;
    const scrollContainer = rootEl?.closest('[data-modal-scroll-container="true"]') as HTMLElement | null;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const maxScroll = scrollHeight - clientHeight;
      const ratio = maxScroll <= 24 ? 1 : Math.min(1, Math.max(0.25, (scrollTop + clientHeight * 0.35) / scrollHeight));
      setPageScrollRatio((prev) => {
        const rounded = Math.round(ratio * 20) / 20;
        if (Math.abs(prev - rounded) < 0.04) return prev;

        const nowIso = new Date().toISOString();
        const existing = readLocalProgressMap()[resource.id];
        const newPct = calculateDocumentReadPercent(currentPage, rounded);
        const bestPct = Math.max(existing?.progressPercent ?? 0, newPct);

        writeLocalProgressEntry({
          resourceId: resource.id,
          lastPageRead: currentPage,
          progressPercent: bestPct,
          scrollRatio: rounded,
          savedOffline: Boolean(existing?.savedOffline ?? bookmark?.savedOffline),
          updatedAt: nowIso,
          pendingSync: !isOnline || Boolean(existing?.pendingSync),
        });
        setLastPersistedAt(nowIso);
        if (!isOnline) {
          setSyncState('offline_saved');
        }
        return rounded;
      });
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [resource?.id, currentPage, isOnline, bookmark?.savedOffline, calculateDocumentReadPercent]);

  // Automatically sync pending localStorage reading progress to server when user returns online
  useEffect(() => {
    if (!isOnline || !resource) return;
    const localMap = readLocalProgressMap();
    const entry = localMap[resource.id];
    if (!entry || !entry.pendingSync) return;

    let cancelled = false;
    const syncPendingProgress = async () => {
      setSyncState('syncing');
      try {
        const ok = await onSaveProgress(
          entry.resourceId,
          entry.lastPageRead,
          entry.progressPercent,
          entry.savedOffline
        );
        if (!cancelled) {
          if (ok !== false) {
            const syncedAt = new Date().toISOString();
            writeLocalProgressEntry({
              ...entry,
              updatedAt: syncedAt,
              pendingSync: false,
            });
            setLastPersistedAt(syncedAt);
            setSyncState('synced');
          } else {
            setSyncState('offline_saved');
          }
        }
      } catch {
        if (!cancelled) {
          setSyncState('offline_saved');
        }
      }
    };

    syncPendingProgress();
    return () => {
      cancelled = true;
    };
  }, [isOnline, resource?.id, onSaveProgress]);

  if (!resource) return null;

  const activePageData = pages[currentPage - 1] || pages[0];
  const localEntry = readLocalProgressMap()[resource.id];
  const isSavedOffline = Boolean(bookmark?.savedOffline ?? localEntry?.savedOffline);
  const isBookmarked = Boolean(bookmark || localEntry);
  const liveCalculatedPercent = calculateDocumentReadPercent(currentPage, pageScrollRatio);
  const progressPercent = Math.max(localEntry?.progressPercent ?? 0, liveCalculatedPercent);
  const qrResourceUrl = `${lanIpHost.replace(/\/$/, '')}/?resource=${resource.id}`;

  const persistAndSyncProgress = async (
    targetPage: number,
    targetSavedOffline: boolean
  ) => {
    const clamped = Math.min(Math.max(1, targetPage), totalPages);
    const pct = Math.round((clamped / totalPages) * 100);
    const nowIso = new Date().toISOString();

    setCurrentPage(clamped);
    setPageScrollRatio(1);
    setLastPersistedAt(nowIso);

    // 1. Always persist immediately to localStorage (works offline and survives reloads)
    writeLocalProgressEntry({
      resourceId: resource.id,
      lastPageRead: clamped,
      progressPercent: pct,
      scrollRatio: 1,
      savedOffline: targetSavedOffline,
      updatedAt: nowIso,
      pendingSync: !isOnline,
    });

    if (!isOnline) {
      setSyncState('offline_saved');
      return;
    }

    // 2. If online, sync to server and clear pendingSync flag
    setSyncState('syncing');
    try {
      const ok = await onSaveProgress(resource.id, clamped, pct, targetSavedOffline);
      writeLocalProgressEntry({
        resourceId: resource.id,
        lastPageRead: clamped,
        progressPercent: pct,
        scrollRatio: 1,
        savedOffline: targetSavedOffline,
        updatedAt: nowIso,
        pendingSync: ok === false,
      });
      setSyncState(ok === false ? 'offline_saved' : 'synced');
    } catch {
      writeLocalProgressEntry({
        resourceId: resource.id,
        lastPageRead: clamped,
        progressPercent: pct,
        scrollRatio: 1,
        savedOffline: targetSavedOffline,
        updatedAt: nowIso,
        pendingSync: true,
      });
      setSyncState('offline_saved');
    }
  };

  const handlePageChange = (nextPage: number) => {
    persistAndSyncProgress(nextPage, isSavedOffline);
    const scrollContainer = readerRootRef.current?.closest('[data-modal-scroll-container="true"]') as HTMLElement | null;
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGenerateAiQuizAndSummary = async () => {
    if (loadingAiSummary) return;
    setLoadingAiSummary(true);
    setSelectedAnswers({});
    try {
      const res = await fetch('/api/ai/summarize-resource', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resourceId: resource.id,
          title: resource.title,
          description: resource.description,
          classGrade: resource.classGrade,
          subject: resource.subject,
          contentBody: resource.contentBody,
          language: resource.language,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiSummary({
          bullets: (data.bullets || []).slice(0, 3),
          quiz: (data.quiz || []).slice(0, 2),
        });
      } else {
        throw new Error('Non-OK response');
      }
    } catch {
      const firstFormula =
        pages.find((p) => p.keyFormula)?.keyFormula ||
        `${resource.classGrade} · ${resource.subject} core syllabus relationship`;
      const firstHeading = pages[0]?.heading || resource.title;
      const secondHeading = pages[1]?.heading || 'Step-by-step classroom application';

      setAiSummary({
        bullets: [
          `Core Concept: ${firstHeading} — focus on understanding the fundamental relationship before memorizing steps.`,
          `Key Formula & Rule: ${firstFormula}`,
          `Practical Application: ${secondHeading} — practice with worked examples in your notebook.`,
        ],
        quiz: [
          {
            question: `Which key formula or takeaway is highlighted in "${resource.title}"?`,
            options: [
              firstFormula,
              'Unbalanced approximation without units',
              'Skipping intermediate verification steps',
              'None of the above',
            ],
            correctIndex: 0,
            explanation: `The lesson specifically highlights "${firstFormula}" as the core takeaway for solving problems accurately.`,
          },
          {
            question: `When revising "${firstHeading}", what is the recommended step-by-step method?`,
            options: [
              'Memorize only the final answer number',
              'Write the formula, substitute known values step-by-step, and verify units',
              'Skip the diagram and units',
              'Guess the answer without checking both sides',
            ],
            correctIndex: 1,
            explanation:
              'Writing the formula and showing step-by-step substitution ensures conceptual clarity and earns full step-wise marks in board exams.',
          },
        ],
      });
    } finally {
      setLoadingAiSummary(false);
      setTimeout(() => {
        quizSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  };

  const fontSizeClass =
    fontScale === 'xlarge'
      ? 'text-xl leading-relaxed'
      : fontScale === 'large'
      ? 'text-lg leading-relaxed'
      : 'text-base leading-relaxed';

  return (
    <Modal
      isOpen={Boolean(resource)}
      onClose={onClose}
      title={resource.title}
      subtitle={`${resource.classGrade} · ${resource.subject} · ${resource.resourceType.replace('_', ' ')} · ${resource.fileSizeKb} KB · Author: ${resource.authorName} · License: ${resource.license}`}
      maxWidthClass="max-w-4xl"
    >
      <div ref={readerRootRef} className="space-y-4 sm:space-y-5">
        {/* STICKY HORIZONTAL PROGRESS BAR AT THE TOP OF THE READER VIEWPORT */}
        <div
          className="sticky top-0 z-30 -mx-3 -mt-3 sm:-mx-6 sm:-mt-6 border-b border-slate-800 bg-slate-950/95 px-3 py-2.5 sm:px-6 sm:py-3 backdrop-blur-md shadow-md"
          role="region"
          aria-label="Sticky Document Reading Progress Bar"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono-tabular font-bold text-[#00F0FF]">
                DOCUMENT READ: {progressPercent}%
              </span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="font-mono-tabular text-slate-300">
                Page {currentPage} of {totalPages}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {syncState === 'syncing' && (
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold text-[#00F0FF]">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  Syncing...
                </span>
              )}
              {syncState === 'synced' && isOnline && (
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold text-[#00FF66]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Saved in localStorage &amp; Synced
                </span>
              )}
              {(syncState === 'offline_saved' || !isOnline) && (
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold text-amber-300">
                  <WifiOff className="h-3.5 w-3.5" />
                  Saved in localStorage (Offline Ready)
                </span>
              )}
              {isOnline && syncState === 'offline_saved' && (
                <button
                  type="button"
                  onClick={() => persistAndSyncProgress(currentPage, isSavedOffline)}
                  className="min-h-[36px] rounded-lg border border-[#00F0FF]/50 bg-slate-900 px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#00F0FF] hover:bg-slate-800 cursor-pointer"
                >
                  Sync Now
                </button>
              )}
            </div>
          </div>

          {/* Sticky Horizontal Progress Bar Track (Click anywhere to seek percentage/page) */}
          <div
            role="progressbar"
            aria-label="Document reading progress percentage"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              if (rect.width <= 0) return;
              const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              const targetPage = Math.max(1, Math.min(totalPages, Math.ceil(clickRatio * totalPages)));
              handlePageChange(targetPage);
            }}
            title="Click anywhere on the sticky progress bar to jump to that section"
            className="mt-2 relative h-2.5 w-full cursor-pointer overflow-hidden rounded-full bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#00FF66] transition-all duration-300 ease-out"
              style={{ width: `${Math.min(100, Math.max(5, progressPercent))}%` }}
            />
          </div>
        </div>

        {/* Interactive Page Milestones & Offline Persistence Details */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3 sm:p-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {pages.map((p) => {
              const reached = p.page <= currentPage;
              const isCurrent = p.page === currentPage;
              return (
                <button
                  key={p.page}
                  type="button"
                  onClick={() => handlePageChange(p.page)}
                  className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start font-mono-tabular text-xs transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#00F0FF] bg-[#00F0FF]/15 font-bold text-white'
                      : reached
                      ? 'border-emerald-500/30 bg-emerald-950/20 text-[#00FF66] hover:border-emerald-500/60'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                  title={`Jump to Page ${p.page}: ${p.heading}`}
                >
                  <span className="truncate">Page {p.page}</span>
                  <span className="shrink-0">{Math.round((p.page / totalPages) * 100)}%</span>
                </button>
              );
            })}
          </div>
          {lastPersistedAt && (
            <p className="font-mono-tabular text-[11px] text-slate-400">
              Offline state stored in localStorage ({LOCAL_READING_PROGRESS_KEY}) · Updated{' '}
              {new Date(lastPersistedAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </p>
          )}
        </div>

        {/* Top Reader Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant={isSavedOffline ? 'secondary' : 'outline'}
              onClick={() =>
                persistAndSyncProgress(currentPage, !isSavedOffline)
              }
            >
              {isSavedOffline ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Saved for Offline ({resource.fileSizeKb} KB)
                </>
              ) : (
                <>
                  <WifiOff className="h-3.5 w-3.5" />
                  Save for Offline ({resource.fileSizeKb} KB)
                </>
              )}
            </Button>

            <Button
              size="sm"
              variant={isBookmarked ? 'primary' : 'outline'}
              onClick={() =>
                persistAndSyncProgress(currentPage, isSavedOffline)
              }
            >
              <Bookmark className="h-3.5 w-3.5" />
              {isBookmarked ? `Bookmarked (${progressPercent}%)` : 'Bookmark'}
            </Button>

            <Button
              size="sm"
              variant="primary"
              disabled={loadingAiSummary}
              onClick={handleGenerateAiQuizAndSummary}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {loadingAiSummary ? 'Generating Quiz...' : '✨ AI Quiz'}
            </Button>

            <Button
              size="sm"
              variant={showQrCardPanel ? 'secondary' : 'outline'}
              onClick={() => setShowQrCardPanel((prev) => !prev)}
            >
              <QrCode className="h-3.5 w-3.5" />
              Print QR Card
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => onDownloadSheet(resource)}
            >
              <Download className="h-3.5 w-3.5" />
              Download Pack
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Font Scaling Controls for Accessibility (44px Touch Targets) */}
            <div
              className="flex items-center rounded-xl border border-slate-800 bg-slate-900 p-0.5"
              role="group"
              aria-label="Text size"
            >
              <button
                type="button"
                onClick={() => setFontScale('normal')}
                className={`min-h-[44px] min-w-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                  fontScale === 'normal'
                    ? 'bg-[#00F0FF] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale('large')}
                className={`min-h-[44px] min-w-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                  fontScale === 'large'
                    ? 'bg-[#00F0FF] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setFontScale('xlarge')}
                className={`min-h-[44px] min-w-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                  fontScale === 'xlarge'
                    ? 'bg-[#00F0FF] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                A++
              </button>
            </div>

            <Button size="sm" variant="ghost" onClick={() => onShareLink(resource)}>
              <Share2 className="h-3.5 w-3.5" />
              Share
            </Button>

            <Button size="sm" variant="ghost" onClick={() => onReport(resource)}>
              <Flag className="h-3.5 w-3.5 text-red-400" />
              Report
            </Button>
          </div>
        </div>

        {/* Printable QR Card Panel for School LAN Sharing */}
        {showQrCardPanel && (
          <div className="rounded-2xl border-2 border-[#00F0FF]/50 bg-slate-950 p-4 sm:p-5">
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 min-w-0 w-full">
                <div className="rounded-2xl bg-white p-3 shrink-0 shadow-md">
                  <QRCodeSVG
                    value={qrResourceUrl}
                    size={140}
                    bgColor="#FFFFFF"
                    fgColor="#0A0F1D"
                    level="M"
                  />
                </div>
                <div className="space-y-1.5 text-start min-w-0 w-full">
                  <p className="font-mono-tabular text-[11px] font-bold text-[#00F0FF]">
                    PRINTABLE LAN CLASSROOM QR CARD
                  </p>
                  <h4 className="text-base font-bold text-white break-words">
                    {resource.title}
                  </h4>
                  <p className="font-mono-tabular text-xs text-slate-300 break-words">
                    Class: <strong className="text-white">{resource.classGrade}</strong> · Subject: <strong className="text-white">{resource.subject}</strong> · File Size: <strong className="text-[#00FF66]">{resource.fileSizeKb} KB</strong>
                  </p>
                  <div className="pt-1">
                    <label className="block text-[11px] text-slate-400">
                      Local Server / LAN URL encoded in QR:
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={lanIpHost}
                      onChange={(e) => setLanIpHost(e.target.value)}
                      className="mt-1 min-h-[44px] w-full max-w-xs rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono-tabular text-xs text-[#00F0FF] text-start focus:border-[#00F0FF] focus:outline-none"
                    />
                  </div>
                  <p className="font-mono-tabular text-[11px] text-slate-400 break-all" dir="ltr">
                    Target: {qrResourceUrl}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" />
                  Print Noticeboard Card
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigator.clipboard.writeText(qrResourceUrl)}
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Copy LAN Link
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Audio / Video Low-Bandwidth Player Bar if resourceType is audio or video */}
        {(resource.resourceType === 'audio' || resource.resourceType === 'video') && (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-sky-900/80 bg-slate-950 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsPlayingMedia(!isPlayingMedia)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-[#00F0FF] text-slate-950 hover:bg-sky-300 cursor-pointer shrink-0"
                aria-label={isPlayingMedia ? 'Pause audio track' : 'Play audio track'}
              >
                {isPlayingMedia ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </button>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white flex items-center gap-1.5 break-words">
                  <Volume2 className="h-4 w-4 text-[#00F0FF] shrink-0" />
                  {resource.resourceType === 'video'
                    ? 'Low-Bandwidth Keyframe Video + Synced Transcript (Opus 24kbps)'
                    : 'Classroom Audio Pronunciation & Dialogue Track'}
                </p>
                <p className="text-xs text-slate-400 tabular-nums break-words">
                  {isPlayingMedia
                    ? 'Playing offline-cached audio stream — 01:18 / 04:00'
                    : 'Tap Play to listen while reading the transcript below'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main In-Browser Document / PDF Page Canvas */}
        <article
          ref={articleRef}
          className="min-h-[340px] w-full overflow-x-hidden break-words rounded-2xl border border-slate-800 bg-[#0A0F1D] p-4 sm:p-6 lg:p-8 shadow-inner"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs text-slate-400">
            <span className="break-words">
              {resource.subject} · {resource.classGrade}
            </span>
            <span className="font-mono-tabular font-semibold text-[#00F0FF]">
              Page {currentPage} of {totalPages} ({progressPercent}% Read)
            </span>
          </div>

          <h3 className="mt-5 text-lg sm:text-xl font-bold text-white break-words">
            {activePageData?.heading}
          </h3>

          <div
            className={`mt-4 font-serif-reader text-slate-200 whitespace-pre-line break-words ${fontSizeClass}`}
          >
            {activePageData?.body}
          </div>

          {activePageData?.keyFormula && (
            <div className="mt-6 rounded-xl border border-sky-900/70 bg-slate-900/90 p-4 overflow-x-auto">
              <p className="text-[11px] font-semibold text-[#00F0FF]">
                Key Formula / Takeaway Summary
              </p>
              <p className="mt-1 font-mono-tabular text-sm font-semibold text-white break-words">
                {activePageData.keyFormula}
              </p>
            </div>
          )}
        </article>

        {/* AI Chapter Quiz & 3-Bullet Revision Summary Below Reader Canvas */}
        {aiSummary && (
          <section
            ref={quizSectionRef}
            aria-label="AI Quick Revision and Self-Check Quiz"
            className="rounded-2xl border border-sky-500/40 bg-slate-950 p-4 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tabular text-xs font-bold text-[#00F0FF]">
                ✨ AI REVISION SUMMARY (3 KEY TAKEAWAYS)
              </p>
              <button
                type="button"
                onClick={handleGenerateAiQuizAndSummary}
                disabled={loadingAiSummary}
                className="min-h-[44px] px-2 font-mono-tabular text-xs font-semibold text-slate-400 hover:text-[#00F0FF] cursor-pointer"
              >
                {loadingAiSummary ? 'Regenerating...' : 'Regenerate Quiz'}
              </button>
            </div>
            <div>
              <ul className="space-y-2 text-sm text-slate-200 list-disc ps-5">
                {aiSummary.bullets.map((bullet, idx) => (
                  <li key={idx} className="leading-relaxed break-words">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-tabular text-xs font-bold text-[#00FF66]">
                  SELF-CHECK CHAPTER QUIZ (2 MCQs)
                </p>
                {Object.keys(selectedAnswers).length > 0 && (
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-white">
                      Score:{' '}
                      <span className="text-[#00FF66]">
                        {
                          aiSummary.quiz.filter(
                            (q, idx) => selectedAnswers[idx] === q.correctIndex
                          ).length
                        }{' '}
                        / {aiSummary.quiz.length}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedAnswers({})}
                      className="min-h-[44px] px-2 font-mono-tabular text-xs text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      Reset Answers
                    </button>
                  </div>
                )}
              </div>
              {aiSummary.quiz.map((qItem, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                const hasAnswered = typeof chosen === 'number';
                const isCorrect = chosen === qItem.correctIndex;

                return (
                  <div
                    key={qIdx}
                    className="rounded-xl border border-slate-800 bg-[#111827] p-4 space-y-3"
                  >
                    <p className="text-sm font-bold text-white break-words">
                      Q{qIdx + 1}. {qItem.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {qItem.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isRightOption = oIdx === qItem.correctIndex;
                        let btnStyle =
                          'border-slate-800 bg-slate-950 text-slate-200 hover:border-sky-400/50 hover:bg-slate-900';
                        if (hasAnswered) {
                          if (isRightOption) {
                            btnStyle =
                              'border-[#00FF66] bg-emerald-950/60 text-[#00FF66] font-semibold';
                          } else if (isSelected && !isRightOption) {
                            btnStyle =
                              'border-red-500 bg-red-950/50 text-red-300';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [qIdx]: oIdx,
                              }))
                            }
                            className={`min-h-[44px] rounded-lg border px-3 py-2 text-start text-xs transition-colors break-words cursor-pointer ${btnStyle}`}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div
                        className={`rounded-lg border p-3 text-xs ${
                          isCorrect
                            ? 'border-[#00FF66]/40 bg-emerald-950/40 text-emerald-200'
                            : 'border-amber-500/40 bg-amber-950/40 text-amber-200'
                        }`}
                      >
                        <p className="font-bold flex items-center gap-1.5 text-white">
                          <CheckCircle2 className="h-4 w-4 text-[#00FF66] shrink-0" />
                          {isCorrect ? 'Correct!' : 'Review Explanation:'}
                        </p>
                        <p className="mt-1 break-words">{qItem.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Page Turn Bar & Sticky Progress Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <Button
            variant="outline"
            size="md"
            disabled={currentPage <= 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
            Previous Page
          </Button>

          <div className="flex flex-wrap items-center gap-1.5">
            {pages.map((p) => (
              <button
                key={p.page}
                type="button"
                onClick={() => handlePageChange(p.page)}
                className={`min-h-[44px] min-w-[44px] rounded-xl font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${
                  currentPage === p.page
                    ? 'bg-[#00F0FF] text-slate-950'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
                aria-label={`Go to page ${p.page}`}
              >
                {p.page}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="md"
            disabled={currentPage >= totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next Page
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
        </div>
      </div>
    </Modal>
  );
};
