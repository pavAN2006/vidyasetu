import React from 'react';
import { ContentLanguage, GradeLevel, LessonVisualType, SubjectType } from '../types.ts';
import { generateQrMatrix } from '../lib/qrCode.ts';

export const MangoSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M34 12C34 12 37 6 42 7" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
    <path
      d="M35 12C41 9 48 11 49 16C44 18 38 17 35 12Z"
      fill="#10B981"
      stroke="#065F46"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M33 15C21 15 14 25 14 37C14 48 22 54 31 54C42 54 50 45 50 32C50 22 43 15 33 15Z"
      fill="#FBBF24"
      stroke="#D97706"
      strokeWidth="2.5"
    />
    <path d="M23 26C21 30 21 36 23 41" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const AppleSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 16V9" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 13C38 9 45 10 46 15C41 18 35 17 32 13Z" fill="#10B981" stroke="#065F46" strokeWidth="2" />
    <path
      d="M32 18C27 16 15 17 14 31C13 44 21 54 28 54C30 54 31 52 32 52C33 52 34 54 36 54C43 54 51 44 50 31C49 17 37 16 32 18Z"
      fill="#EF4444"
      stroke="#B91C1C"
      strokeWidth="2.5"
    />
    <path d="M21 26C19 30 19 35 21 39" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const BananaSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M46 13L50 10" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
    <path
      d="M14 44C23 48 39 45 48 32C52 25 51 17 47 13C44 19 41 26 35 32C28 38 20 39 12 38C11 40 12 43 14 44Z"
      fill="#FDE047"
      stroke="#CA8A04"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const CowSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M16 20L10 14M48 20L54 14" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
    <rect x="16" y="18" width="32" height="28" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
    <circle cx="24" cy="28" r="3" fill="#0F172A" />
    <circle cx="40" cy="28" r="3" fill="#0F172A" />
    <rect x="20" y="34" width="24" height="12" rx="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
    <circle cx="27" cy="40" r="1.8" fill="#9D174D" />
    <circle cx="37" cy="40" r="1.8" fill="#9D174D" />
  </svg>
);

export const ElephantSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="15" cy="30" r="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
    <circle cx="49" cy="30" r="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
    <circle cx="32" cy="28" r="14" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
    <path d="M32 34V48C32 51 36 53 39 50" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
    <circle cx="26" cy="25" r="2.2" fill="#0F172A" />
    <circle cx="38" cy="25" r="2.2" fill="#0F172A" />
  </svg>
);

export const PeacockSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M12 38C12 20 21 12 32 12C43 12 52 20 52 38" fill="#A7F3D0" stroke="#059669" strokeWidth="2.5" />
    <circle cx="21" cy="24" r="3" fill="#2563EB" />
    <circle cx="32" cy="19" r="3" fill="#2563EB" />
    <circle cx="43" cy="24" r="3" fill="#2563EB" />
    <ellipse cx="32" cy="42" rx="9" ry="12" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
    <circle cx="32" cy="30" r="5" fill="#0284C7" />
    <path d="M32 31L36 32L32 34Z" fill="#F59E0B" />
  </svg>
);

export const ShapeSvg: React.FC<{ kind: 'circle' | 'square' | 'triangle'; className?: string }> = ({
  kind,
  className = 'w-10 h-10',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {kind === 'circle' && <circle cx="24" cy="24" r="16" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />}
    {kind === 'square' && (
      <rect x="9" y="9" width="30" height="30" rx="4" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
    )}
    {kind === 'triangle' && (
      <path d="M24 8L41 38H7L24 8Z" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
    )}
  </svg>
);

export const SubjectIconSvg: React.FC<{ subject: SubjectType }> = ({ subject }) => {
  switch (subject) {
    case 'Mathematics':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path d="M10 6V16M5 11H15" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M17 24H27" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'EVS':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M8 24C8 14 15 7 25 7C25 17 18 24 8 24Z"
            fill="#A7F3D0"
            stroke="#059669"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M7 25L18 14" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'English':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M5 8C9 8 13 9.5 16 12C19 9.5 23 8 27 8V23C23 23 19 24.5 16 27C13 24.5 9 23 5 23V8Z"
            stroke="#EA580C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M16 12V27" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'Kannada':
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 text-[22px] font-extrabold text-[#D97706] leading-none">
          ಕ
        </span>
      );
    case 'Hindi':
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 text-[22px] font-extrabold text-[#7C3AED] leading-none">
          अ
        </span>
      );
  }
};

export const LessonVisualCards: React.FC<{
  visualType: LessonVisualType;
  items?: Array<{ label: string; subLabel?: string }>;
}> = ({ visualType, items }) => {
  const list = items && items.length > 0 ? items : [{ label: '1' }, { label: '2' }, { label: '3' }];

  return (
    <div className="grid grid-cols-3 gap-3 my-5">
      {list.map((item, idx) => (
        <div
          key={`${item.label}-${idx}`}
          className="flex flex-col items-center justify-center rounded-2xl border border-[#FDE68A] bg-[#FEF3C7] dark:bg-[#292214] dark:border-[#92400E]/60 px-3 py-4 text-center"
        >
          {visualType === 'mangoes' && <MangoSvg className="w-12 h-12 mb-2" />}

          {visualType === 'shapes' && (
            <ShapeSvg
              kind={idx === 0 ? 'circle' : idx === 1 ? 'square' : 'triangle'}
              className="w-12 h-12 mb-2"
            />
          )}

          {(visualType === 'leaves' || visualType === 'plants') && (
            <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mb-2" aria-hidden="true">
              <path
                d="M12 36C12 20 22 10 38 10C38 26 28 36 12 36Z"
                fill="#A7F3D0"
                stroke="#059669"
                strokeWidth="2.5"
              />
              <path d="M10 38L28 20" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          )}

          {(visualType === 'water_cycle' || visualType === 'save_water') && (
            <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mb-2" aria-hidden="true">
              {idx === 0 && visualType === 'water_cycle' ? (
                <circle cx="24" cy="24" r="11" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
              ) : idx === 1 && visualType === 'water_cycle' ? (
                <path
                  d="M14 33H35C38.5 33 41 30.5 41 27C41 23.8 38.6 21.2 35.4 21C34.2 16.5 30.1 13.5 25.5 13.5C20 13.5 15.5 18 15.5 23.5C12.5 24 10.5 26.2 10.5 29C10.5 31.3 12 33 14 33Z"
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                />
              ) : (
                <path
                  d="M24 9C24 9 13 22 13 30C13 36 18 40 24 40C30 40 35 36 35 30C35 22 24 9 24 9Z"
                  fill="#BAE6FD"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                />
              )}
            </svg>
          )}

          {visualType === 'roti_fractions' && (
            <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mb-2" aria-hidden="true">
              <circle cx="24" cy="24" r="16" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
              {idx === 1 && <path d="M24 8V40" stroke="#92400E" strokeWidth="2.5" />}
              {idx >= 2 && (
                <>
                  <path d="M24 8V40M8 24H40" stroke="#92400E" strokeWidth="2.5" />
                  <path d="M24 24L24 8A16 16 0 0 1 40 24Z" fill="#F59E0B" />
                </>
              )}
            </svg>
          )}

          {visualType === 'colors' && (
            <div
              className="w-11 h-11 rounded-full border-2 border-slate-700/20 mb-2"
              style={{
                backgroundColor: idx === 0 ? '#EF4444' : idx === 1 ? '#10B981' : '#FACC15',
              }}
            />
          )}

          {(visualType === 'family' || visualType === 'book') && (
            <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mb-2" aria-hidden="true">
              <path
                d="M10 14h10a4 4 0 0 1 4 4v18a3 3 0 0 0-3-3H10V14Z"
                fill="#E6F4EE"
                stroke="#064E3B"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M38 14H28a4 4 0 0 0-4 4v18a3 3 0 0 1 3-3h11V14Z"
                fill="#FFFFFF"
                stroke="#064E3B"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          )}

          <span className="text-lg font-extrabold text-[#0F172A] dark:text-[#FEF3C7] leading-tight">
            {item.label}
          </span>
          {item.subLabel && (
            <span className="mt-0.5 text-[11px] font-semibold text-[#92400E] dark:text-amber-200">
              {item.subLabel}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export const AutoTeacherSvgPreview: React.FC<{
  title: string;
  grade: GradeLevel;
  subject: SubjectType;
  language: ContentLanguage;
  sizeKb: number;
  activityType: 'counting' | 'match' | 'reading';
}> = ({ title, grade, subject, language, sizeKb, activityType }) => {
  const badgeColor =
    subject === 'Mathematics'
      ? '#3B82F6'
      : subject === 'EVS'
      ? '#10B981'
      : subject === 'English'
      ? '#F97316'
      : subject === 'Kannada'
      ? '#F59E0B'
      : '#8B5CF6';

  const shortTitle = title.trim().slice(0, 28) || 'Untitled lesson';
  const langLabel = language === 'en' ? 'EN' : language === 'kn' ? 'ಕನ್ನಡ' : 'हिन्दी';

  return (
    <div className="flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0B1120] p-4">
      <svg viewBox="0 0 320 104" className="w-full max-w-[340px] h-[104px]" role="img" aria-label={`SVG preview for ${shortTitle}`}>
        <rect x="2" y="2" width="316" height="100" rx="14" fill="#FFFFFF" stroke={badgeColor} strokeWidth="2" />
        <rect x="14" y="16" width="72" height="72" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="50" cy="54" r="17" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
        <path d="M50 35C54 29 59 30 61 35" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />

        <text x="100" y="34" fill="#0F172A" fontSize="14" fontWeight="700">
          {shortTitle}
        </text>
        <text x="100" y="54" fill="#475569" fontSize="11" fontWeight="600">
          {grade} · {subject} · {sizeKb} KB
        </text>

        <rect x="100" y="66" width="110" height="22" rx="8" fill="#E6F4EE" />
        <text x="155" y="80" textAnchor="middle" fill="#064E3B" fontSize="10" fontWeight="700">
          {activityType.toUpperCase()} · {langLabel}
        </text>
      </svg>
    </div>
  );
};

export const FallbackBookCoverSvg: React.FC<{
  source: 'local' | 'portal' | 'open_library' | 'gutendex';
  className?: string;
}> = ({ source, className = 'w-14 h-16' }) => {
  const palette =
    source === 'local'
      ? { bg: '#E6F4EE', border: '#064E3B', spine: '#064E3B' }
      : source === 'portal'
      ? { bg: '#EFF6FF', border: '#2563EB', spine: '#2563EB' }
      : source === 'open_library'
      ? { bg: '#FFF7ED', border: '#EA580C', spine: '#EA580C' }
      : { bg: '#F5F3FF', border: '#7C3AED', spine: '#7C3AED' };

  return (
    <svg viewBox="0 0 56 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="48" height="56" rx="6" fill={palette.bg} stroke={palette.border} strokeWidth="2.2" />
      <rect x="4" y="4" width="10" height="56" rx="3" fill={palette.spine} />
      <line x1="20" y1="20" x2="44" y2="20" stroke={palette.border} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="20" y1="29" x2="39" y2="29" stroke={palette.border} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="20" y1="38" x2="35" y2="38" stroke={palette.border} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
};

export const QrCodeSvg: React.FC<{ value: string; size?: number }> = ({ value, size = 180 }) => {
  const matrix = React.useMemo(() => generateQrMatrix(value), [value]);
  const count = matrix.length;
  const quiet = 2;
  const total = count + quiet * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      className="mx-auto block bg-white"
      role="img"
      aria-label={`QR code for ${value}`}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width="1"
              height="1"
              fill="#0F172A"
            />
          ) : null
        )
      )}
    </svg>
  );
};
