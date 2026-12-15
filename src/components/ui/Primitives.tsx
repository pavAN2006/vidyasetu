import React, { useEffect } from 'react';
import { X, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { PrimarySubject } from '../../types.ts';

export interface SubjectColorSpec {
  hex: string;
  solidBg: string;
  softBg: string;
  border: string;
  text: string;
  darkText: string;
  badge: string;
  tagline: string;
}

export const SUBJECT_THEME: Record<PrimarySubject, SubjectColorSpec> = {
  Mathematics: {
    hex: '#2563EB',
    solidBg: 'bg-[#2563EB] text-white',
    softBg: 'bg-blue-50 dark:bg-blue-950/60',
    border: 'border-[#2563EB] dark:border-blue-500',
    text: 'text-[#1D4ED8] dark:text-blue-300',
    darkText: 'text-blue-300',
    badge: 'bg-[#2563EB] text-white',
    tagline: '1 + 2 = 3 · Shapes & Counting',
  },
  EVS: {
    hex: '#059669',
    solidBg: 'bg-[#059669] text-white',
    softBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    border: 'border-[#059669] dark:border-emerald-500',
    text: 'text-[#047857] dark:text-emerald-300',
    darkText: 'text-emerald-300',
    badge: 'bg-[#059669] text-white',
    tagline: 'Plants, Water & Our Village',
  },
  English: {
    hex: '#EA580C',
    solidBg: 'bg-[#EA580C] text-white',
    softBg: 'bg-orange-50 dark:bg-orange-950/60',
    border: 'border-[#EA580C] dark:border-orange-500',
    text: 'text-[#C2410C] dark:text-orange-300',
    darkText: 'text-orange-300',
    badge: 'bg-[#EA580C] text-white',
    tagline: 'A B C · Stories & Phonics',
  },
  Kannada: {
    hex: '#D97706',
    solidBg: 'bg-[#D97706] text-white',
    softBg: 'bg-amber-50 dark:bg-amber-950/60',
    border: 'border-[#D97706] dark:border-amber-500',
    text: 'text-[#B45309] dark:text-amber-300',
    darkText: 'text-amber-300',
    badge: 'bg-[#D97706] text-white',
    tagline: 'ಅ ಆ ಇ · ಕನ್ನಡ ಓದು ಮತ್ತು ಕಥೆ',
  },
  Hindi: {
    hex: '#7C3AED',
    solidBg: 'bg-[#7C3AED] text-white',
    softBg: 'bg-violet-50 dark:bg-violet-950/60',
    border: 'border-[#7C3AED] dark:border-violet-500',
    text: 'text-[#6D28D9] dark:text-violet-300',
    darkText: 'text-violet-300',
    badge: 'bg-[#7C3AED] text-white',
    tagline: 'अ आ इ · हिंदी अक्षर और कहानी',
  },
};

export function getSubjectTheme(subject: string): SubjectColorSpec {
  const s = subject.toLowerCase();
  if (s.includes('math')) return SUBJECT_THEME.Mathematics;
  if (s.includes('evs') || s.includes('env') || s.includes('science')) return SUBJECT_THEME.EVS;
  if (s.includes('kannada')) return SUBJECT_THEME.Kannada;
  if (s.includes('hindi')) return SUBJECT_THEME.Hindi;
  return SUBJECT_THEME.English;
}

export const GRADE_THEME: Record<string, { active: string; idle: string }> = {
  'Class 1': {
    active: 'bg-[#2563EB] text-white border-[#2563EB]',
    idle: 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-blue-300 dark:border-blue-700 hover:border-[#2563EB]',
  },
  'Class 2': {
    active: 'bg-[#059669] text-white border-[#059669]',
    idle: 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-emerald-300 dark:border-emerald-700 hover:border-[#059669]',
  },
  'Class 3': {
    active: 'bg-[#EA580C] text-white border-[#EA580C]',
    idle: 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-orange-300 dark:border-orange-700 hover:border-[#EA580C]',
  },
  'Class 4': {
    active: 'bg-[#D97706] text-white border-[#D97706]',
    idle: 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-amber-300 dark:border-amber-700 hover:border-[#D97706]',
  },
  'Class 5': {
    active: 'bg-[#7C3AED] text-white border-[#7C3AED]',
    idle: 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-violet-300 dark:border-violet-700 hover:border-[#7C3AED]',
  },
};

export const SubjectFlatIcon: React.FC<{ subject: string; className?: string }> = ({
  subject,
  className = 'h-8 w-8',
}) => {
  const s = subject.toLowerCase();
  if (s.includes('math')) {
    return (
      <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M11 8V14M8 11H14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="22" y="4" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M26 11H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="4" y="22" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M8.5 26.5L13.5 31.5M13.5 26.5L8.5 31.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="22" y="22" width="14" height="14" rx="3" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2.5" />
        <path d="M26 27.5H32M26 31.5H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (s.includes('evs') || s.includes('env') || s.includes('science')) {
    return (
      <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M9 31C9 18 19 9 32 8C31 21 22 31 9 31Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M9 31L23 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    );
  }
  if (s.includes('kannada')) {
    return (
      <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="32" height="30" rx="6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" />
        <text x="20" y="26" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="700" fontFamily="Noto Sans Kannada, sans-serif">
          ಅ
        </text>
      </svg>
    );
  }
  if (s.includes('hindi')) {
    return (
      <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="32" height="30" rx="6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" />
        <text x="20" y="26" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="700" fontFamily="Noto Sans Devanagari, sans-serif">
          अ
        </text>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M6 10H18C19.1 10 20 10.9 20 12V31C20 29.9 19.1 29 18 29H6V10Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M34 10H22C20.9 10 20 10.9 20 12V31C20 29.9 20.9 29 22 29H34V10Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 16H16M24 16H30M24 22H29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none';

  const variants: Record<string, string> = {
    primary:
      'border-2 border-[#2563EB] bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#0B1120] dark:hover:bg-cyan-300',
    secondary:
      'border-2 border-[#059669] bg-[#059669] text-white hover:bg-[#047857] dark:border-emerald-400 dark:bg-emerald-400 dark:text-[#0B1120] dark:hover:bg-emerald-300',
    outline:
      'border-2 border-slate-300 bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-slate-50 dark:border-slate-600 dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-cyan-400 dark:hover:bg-slate-800',
    ghost:
      'border-2 border-transparent bg-transparent text-[#0F172A] hover:bg-slate-200/70 dark:text-[#F8FAFC] dark:hover:bg-slate-800',
    danger:
      'border-2 border-red-600 bg-red-600 text-white hover:bg-red-700 dark:border-red-500 dark:bg-red-600 dark:hover:bg-red-500',
  };

  const sizes: Record<string, string> = {
    sm: 'min-h-[48px] min-w-[48px] px-3.5 py-2 text-xs',
    md: 'min-h-[48px] min-w-[48px] px-4 py-2.5 text-sm',
    lg: 'min-h-[52px] min-w-[48px] px-6 py-3 text-base',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`min-w-0 rounded-2xl border-2 border-slate-300 bg-white p-4 sm:p-6 text-[#0F172A] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] ${className}`}
    >
      {children}
    </div>
  );
};

export interface FilterChipOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterChipsProps {
  label?: string;
  options: FilterChipOption[];
  selected: string;
  onSelect: (value: string) => void;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  label,
  options,
  selected,
  onSelect,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label={label || 'Filter options'}>
      {options.map((opt) => {
        const isActive = selected === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(opt.value)}
            aria-pressed={isActive}
            className={`min-h-[48px] min-w-[48px] rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isActive
                ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#0B1120]'
                : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-cyan-400'
            }`}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' ? (
              <span
                className={`ms-1.5 font-mono-tabular text-xs ${
                  isActive
                    ? 'text-white/90 dark:text-[#0B1120]/85'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                ({opt.count})
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-2xl',
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div
        className={`w-full ${maxWidthClass} min-w-0 rounded-2xl border-2 border-slate-300 bg-white text-[#0F172A] dark:border-slate-600 dark:bg-[#0B1120] dark:text-[#F8FAFC] my-auto max-h-[94vh] flex flex-col overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-3 border-b-2 border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#1E293B] px-3 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <h2
              id="modal-heading"
              className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] break-words leading-snug"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300 break-words">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl border-2 border-slate-300 bg-white text-[#0F172A] hover:border-red-500 hover:text-red-600 dark:border-slate-600 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:hover:border-red-400 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div
          data-modal-scroll-container="true"
          className="overflow-y-auto overflow-x-hidden p-3 sm:p-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export interface ToastMessage {
  id: string;
  text: string;
  kind: 'success' | 'warning' | 'info';
}

export const Toast: React.FC<{
  toast: ToastMessage | null;
  onDismiss: () => void;
}> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="h-5 w-5 text-[#059669] dark:text-emerald-400 shrink-0" />,
    warning: <AlertTriangle className="h-5 w-5 text-[#D97706] dark:text-amber-400 shrink-0" />,
    info: <Info className="h-5 w-5 text-[#2563EB] dark:text-cyan-400 shrink-0" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-5 start-3 end-3 sm:start-auto sm:end-5 z-50 flex max-w-md items-center justify-between gap-3 rounded-xl border-2 border-[#0F172A] bg-white px-4 py-2.5 text-sm font-bold text-[#0F172A] dark:border-cyan-400 dark:bg-[#1E293B] dark:text-[#F8FAFC]"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {iconMap[toast.kind]}
        <span className="break-words leading-snug">{toast.text}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export const SkeletonLoaderGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading lessons"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] p-4 space-y-3"
        >
          <div className="h-24 w-full rounded-xl bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-5 w-11/12 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-12 w-full rounded-xl bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
};

// Lightweight (<2 KB) flat vector diagram headers coded strictly to the 5 Primary Subject Colors
export const SubjectVisualHeader: React.FC<{
  subject: string;
  resourceType: string;
  classGrade: string;
  language?: string;
}> = ({ subject, resourceType, classGrade, language }) => {
  const theme = getSubjectTheme(subject);
  const langLabel =
    language === 'kn' ? 'ಕನ್ನಡ' : language === 'hi' ? 'हिन्दी' : 'English';

  return (
    <div
      className={`relative flex min-h-[96px] w-full items-center justify-between gap-3 overflow-hidden rounded-xl border-2 ${theme.border} ${theme.softBg} px-4 py-3`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold ${theme.badge}`}
          >
            {classGrade}
          </span>
          <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {langLabel}
          </span>
          <span className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            · {resourceType.replace('_', ' ')}
          </span>
        </div>
        <p className={`mt-2 text-sm font-bold break-words ${theme.text}`}>
          {theme.tagline}
        </p>
      </div>
      <div className={`shrink-0 ${theme.text}`}>
        <SubjectFlatIcon subject={subject} className="h-12 w-12" />
      </div>
    </div>
  );
};
