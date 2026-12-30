import React from 'react';
import { KidGenre } from '../types.ts';

/** Friendly lightweight mascot: Setu the Owl (<1.5 KB) */
export const SetuOwlMascotSvg: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20',
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    {/* Soft glow halo */}
    <circle cx="48" cy="48" r="42" fill="#ECFDF5" opacity="0.9" />
    {/* Body */}
    <ellipse cx="48" cy="54" rx="26" ry="28" fill="#059669" />
    <ellipse cx="48" cy="61" rx="17" ry="18" fill="#FEF3C7" />
    {/* Ears */}
    <path d="M26 32L22 18L36 27Z" fill="#047857" />
    <path d="M70 32L74 18L60 27Z" fill="#047857" />
    {/* Waving wing */}
    <path
      d="M71 48C82 40 86 30 80 26C75 23 68 32 66 42Z"
      fill="#047857"
      stroke="#065F46"
      strokeWidth="2"
    />
    {/* Resting wing */}
    <ellipse cx="22" cy="56" rx="7" ry="14" transform="rotate(14 22 56)" fill="#047857" />
    {/* Eyes */}
    <circle cx="38" cy="43" r="9.5" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.5" />
    <circle cx="58" cy="43" r="9.5" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.5" />
    <circle cx="39" cy="43" r="4.5" fill="#0F172A" />
    <circle cx="59" cy="43" r="4.5" fill="#0F172A" />
    <circle cx="40.5" cy="41.5" r="1.6" fill="#FFFFFF" />
    <circle cx="60.5" cy="41.5" r="1.6" fill="#FFFFFF" />
    {/* Beak */}
    <path d="M44 50L52 50L48 56Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Little feet */}
    <ellipse cx="40" cy="82" rx="5.5" ry="3.2" fill="#F59E0B" />
    <ellipse cx="56" cy="82" rx="5.5" ry="3.2" fill="#F59E0B" />
    {/* Tiny floating star */}
    <path d="M18 28L20 32L24 34L20 36L18 40L16 36L12 34L16 32Z" fill="#F59E0B" />
  </svg>
);

export const StarJarSvg: React.FC<{ className?: string }> = ({ className = 'w-11 h-12' }) => (
  <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden="true">
    <rect x="14" y="4" width="20" height="7" rx="3" fill="#059669" />
    <rect x="8" y="11" width="32" height="40" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
    <path d="M24 20L26.5 25L32 25.8L28 29.6L29 35L24 32.4L19 35L20 29.6L16 25.8L21.5 25L24 20Z" fill="#F59E0B" />
    <circle cx="17" cy="42" r="3" fill="#FBBF24" />
    <circle cx="31" cy="41" r="2.5" fill="#F59E0B" />
    <path d="M13 18V28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
  </svg>
);

export const GenreIconSvg: React.FC<{ genre: KidGenre; className?: string }> = ({
  genre,
  className = 'w-10 h-10',
}) => {
  switch (genre) {
    case 'stories':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="36" height="32" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.2" />
          <path d="M14 17h8a3 3 0 0 1 2 1 3 3 0 0 1 2-1h8v16h-8a2 2 0 0 0-2 1 2 2 0 0 0-2-1h-8V17Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 12L25.2 14.5L28 15L25.8 16.5L26.2 19L24 17.6L21.8 19L22.2 16.5L20 15L22.8 14.5L24 12Z" fill="#F59E0B" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="36" height="32" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M24 13C28 18 30 23 30 29H18C18 23 20 18 24 13Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="24" cy="23" r="2.8" fill="#38BDF8" />
          <path d="M21 31L24 36L27 31Z" fill="#F59E0B" />
        </svg>
      );
    case 'math':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="36" height="32" rx="10" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2.2" />
          <path d="M16 20V28M12 24H20" stroke="#DB2777" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="31" cy="20" r="3" fill="#EC4899" />
          <circle cx="31" cy="29" r="3" fill="#F472B6" />
        </svg>
      );
    case 'heroes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="36" height="32" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
          <path d="M24 13L27 20L34 20.5L28.5 25L30.2 32L24 28.2L17.8 32L19.5 25L14 20.5L21 20L24 13Z" fill="#7C3AED" />
        </svg>
      );
  }
};

export const KidBookCoverSvg: React.FC<{
  genre: KidGenre;
  className?: string;
}> = ({ genre, className = 'w-full h-28' }) => {
  const theme =
    genre === 'stories'
      ? { bg: '#FEF3C7', border: '#F59E0B', accent: '#D97706', circle: '#FDE68A' }
      : genre === 'science'
      ? { bg: '#E0F2FE', border: '#0284C7', accent: '#0369A1', circle: '#BAE6FD' }
      : genre === 'math'
      ? { bg: '#FCE7F3', border: '#EC4899', accent: '#BE185D', circle: '#FBCFE8' }
      : { bg: '#EDE9FE', border: '#7C3AED', accent: '#5B21B6', circle: '#DDD6FE' };

  return (
    <svg viewBox="0 0 180 100" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="1" width="178" height="98" rx="16" fill={theme.bg} stroke={theme.border} strokeWidth="2" />
      <circle cx="145" cy="28" r="24" fill={theme.circle} />
      <circle cx="38" cy="78" r="18" fill={theme.circle} opacity="0.7" />
      {genre === 'stories' && (
        <>
          <path d="M58 34h26a7 7 0 0 1 6 3 7 7 0 0 1 6-3h26v36H96a5 5 0 0 0-6 2 5 5 0 0 0-6-2H58V34Z" fill="#FFFFFF" stroke={theme.accent} strokeWidth="3" strokeLinejoin="round" />
          <path d="M90 19L92.4 24L98 24.8L94 28.4L95 34L90 31.2L85 34L86 28.4L82 24.8L87.6 24L90 19Z" fill="#F59E0B" />
        </>
      )}
      {genre === 'science' && (
        <>
          <path d="M90 22C98 32 103 44 103 58H77C77 44 82 32 90 22Z" fill="#FFFFFF" stroke={theme.accent} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="90" cy="45" r="6" fill="#38BDF8" />
          <path d="M84 60L90 73L96 60Z" fill="#F59E0B" />
        </>
      )}
      {genre === 'math' && (
        <>
          <rect x="64" y="28" width="22" height="22" rx="6" fill="#FFFFFF" stroke={theme.accent} strokeWidth="2.8" />
          <path d="M75 34V44M70 39H80" stroke={theme.accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="106" cy="56" r="14" fill="#FBBF24" stroke="#D97706" strokeWidth="2.8" />
          <path d="M106 41C109 36 113 37 114 41" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {genre === 'heroes' && (
        <>
          <circle cx="90" cy="50" r="24" fill="#FFFFFF" stroke={theme.accent} strokeWidth="3" />
          <path d="M90 31L94.8 41.2L106 42.4L97.5 50L99.8 61L90 55.5L80.2 61L82.5 50L74 42.4L85.2 41.2L90 31Z" fill="#7C3AED" />
        </>
      )}
    </svg>
  );
};
