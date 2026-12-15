import React from 'react';
import { LessonPage, Subject } from './types.ts';

export const SUBJECT_COLORS: Record<
  Subject,
  { bg: string; badge: string; accent: string; softBg: string; border: string }
> = {
  Mathematics: {
    bg: '#DBEAFE',
    badge: '#1D4ED8',
    accent: '#2563EB',
    softBg: '#EFF6FF',
    border: '#93C5FD',
  },
  EVS: {
    bg: '#D1FAE5',
    badge: '#047857',
    accent: '#059669',
    softBg: '#ECFDF5',
    border: '#6EE7B7',
  },
  English: {
    bg: '#FFEDD5',
    badge: '#C2410C',
    accent: '#EA580C',
    softBg: '#FFF7ED',
    border: '#FDBA74',
  },
  Kannada: {
    bg: '#FEF3C7',
    badge: '#B45309',
    accent: '#D97706',
    softBg: '#FFFBEB',
    border: '#FCD34D',
  },
  Hindi: {
    bg: '#EDE9FE',
    badge: '#6D28D9',
    accent: '#7C3AED',
    softBg: '#F5F3FF',
    border: '#C4B5FD',
  },
};

export const SubjectIconSvg: React.FC<{ subject: Subject; size?: number }> = ({
  subject,
  size = 34,
}) => {
  switch (subject) {
    case 'Mathematics':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#1D4ED8" />
          <path d="M13 14h6M16 11v6M23 14h6M13 25h6M23 23l5 5M28 23l-5 5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'EVS':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#047857" />
          <path d="M12 28c0-9 7-15 16-15 0 9-6 15-16 15Z" fill="#A7F3D0" />
          <path d="M12 28c4-4 8-8 13-12" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'English':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#C2410C" />
          <text x="20" y="26" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="sans-serif">
            Aa
          </text>
        </svg>
      );
    case 'Kannada':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#B45309" />
          <text x="20" y="27" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="800" fontFamily="Noto Sans Kannada, sans-serif">
            ಕ
          </text>
        </svg>
      );
    case 'Hindi':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#6D28D9" />
          <text x="20" y="27" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="800" fontFamily="Noto Sans Devanagari, sans-serif">
            अ
          </text>
        </svg>
      );
  }
};

export const LessonThumbnailSvg: React.FC<{
  subject: Subject;
  grade: number;
  title: string;
}> = ({ subject, grade, title }) => {
  const palette = SUBJECT_COLORS[subject];
  const shortTitle = title.length > 26 ? `${title.slice(0, 24)}…` : title;
  return (
    <svg
      viewBox="0 0 280 120"
      className="w-full h-full block"
      role="img"
      aria-label={`${subject} Class ${grade}`}
    >
      <rect width="280" height="120" fill={palette.bg} />
      <circle cx="242" cy="24" r="34" fill={palette.accent} opacity="0.16" />
      <circle cx="34" cy="108" r="28" fill={palette.accent} opacity="0.12" />
      <rect x="16" y="16" width="66" height="22" rx="11" fill="#ffffff" />
      <text x="49" y="31" textAnchor="middle" fill={palette.badge} fontSize="11" fontWeight="800">
        CLASS {grade}
      </text>
      <g transform="translate(120, 28)">
        <rect x="0" y="0" width="44" height="44" rx="12" fill={palette.badge} />
        <text x="22" y="29" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">
          {subject === 'Mathematics'
            ? '123'
            : subject === 'EVS'
            ? '🌿'
            : subject === 'English'
            ? 'Aa'
            : subject === 'Kannada'
            ? 'ಅ'
            : 'अ'}
        </text>
      </g>
      <text x="140" y="98" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
        {shortTitle}
      </text>
    </svg>
  );
};

export const SceneIllustrationSvg: React.FC<{ scene: LessonPage['visualScene'] }> = ({ scene }) => {
  switch (scene) {
    case 'counting':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#EFF6FF" />
          <rect x="20" y="34" width="28" height="28" rx="6" fill="#2563EB" />
          <rect x="54" y="34" width="28" height="28" rx="6" fill="#2563EB" />
          <rect x="88" y="34" width="28" height="28" rx="6" fill="#2563EB" />
          <text x="128" y="54" fontSize="20" fontWeight="800" fill="#1E293B">+</text>
          <rect x="148" y="34" width="28" height="28" rx="6" fill="#059669" />
          <rect x="182" y="34" width="28" height="28" rx="6" fill="#059669" />
          <text x="120" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">1  2  3  +  4  5 = 5</text>
        </svg>
      );
    case 'plants':
    case 'story_tree':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#ECFDF5" />
          <circle cx="196" cy="24" r="14" fill="#FBBF24" />
          <rect x="114" y="50" width="12" height="32" rx="4" fill="#92400E" />
          <circle cx="120" cy="36" r="24" fill="#10B981" />
          <circle cx="100" cy="44" r="15" fill="#059669" />
          <circle cx="140" cy="44" r="15" fill="#059669" />
          <rect x="20" y="80" width="200" height="8" rx="4" fill="#6EE7B7" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#EFF6FF" />
          <circle cx="48" cy="26" r="14" fill="#F59E0B" />
          <path d="M110 38h52a12 12 0 0 0 0-24 16 16 0 0 0-31-3A13 13 0 0 0 110 38Z" fill="#93C5FD" />
          <path d="M120 48v10M136 48v10M152 48v10" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 78q24-8 48 0t48 0t48 0t48 0" stroke="#0284C7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'animals':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#FFF7ED" />
          <circle cx="62" cy="48" r="22" fill="#FDBA74" />
          <text x="62" y="56" textAnchor="middle" fontSize="24">🐘</text>
          <circle cx="120" cy="48" r="22" fill="#FED7AA" />
          <text x="120" y="56" textAnchor="middle" fontSize="24">🦜</text>
          <circle cx="178" cy="48" r="22" fill="#FDBA74" />
          <text x="178" y="56" textAnchor="middle" fontSize="24">🐄</text>
        </svg>
      );
    case 'alphabet_kn':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#FFFBEB" />
          <rect x="28" y="20" width="52" height="56" rx="12" fill="#F59E0B" />
          <text x="54" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">ಅ</text>
          <rect x="94" y="20" width="52" height="56" rx="12" fill="#D97706" />
          <text x="120" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">ಆ</text>
          <rect x="160" y="20" width="52" height="56" rx="12" fill="#B45309" />
          <text x="186" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">ಕ</text>
        </svg>
      );
    case 'alphabet_hi':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#F5F3FF" />
          <rect x="28" y="20" width="52" height="56" rx="12" fill="#7C3AED" />
          <text x="54" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">अ</text>
          <rect x="94" y="20" width="52" height="56" rx="12" fill="#6D28D9" />
          <text x="120" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">आ</text>
          <rect x="160" y="20" width="52" height="56" rx="12" fill="#5B21B6" />
          <text x="186" y="56" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">क</text>
        </svg>
      );
    case 'fractions':
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#EFF6FF" />
          <circle cx="72" cy="48" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M72 20v56" stroke="#B45309" strokeWidth="2.5" />
          <text x="72" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">1/2 + 1/2</text>
          <circle cx="168" cy="48" r="28" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M168 20v56M140 48h56" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="168" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">4 Quarters</text>
        </svg>
      );
    case 'shapes':
    case 'solar_village':
    default:
      return (
        <svg viewBox="0 0 240 96" className="w-full max-w-[260px] h-auto mx-auto" aria-hidden="true">
          <rect width="240" height="96" rx="14" fill="#ECFDF5" />
          <circle cx="56" cy="48" r="22" fill="#2563EB" />
          <polygon points="120,24 146,70 94,70" fill="#EA580C" />
          <rect x="164" y="26" width="42" height="42" rx="6" fill="#059669" />
        </svg>
      );
  }
};
