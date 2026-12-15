import React from 'react';
import { SubjectId } from '../types.ts';

export const VidyaSetuLogoIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <rect width="36" height="36" rx="9" fill="#064E3B" />
    <path
      d="M8.5 11.5C12 11.5 15.5 12.8 18 15C20.5 12.8 24 11.5 27.5 11.5V25C24 25 20.5 26.3 18 28.5C15.5 26.3 12 25 8.5 25V11.5Z"
      fill="#FFFFFF"
    />
    <path d="M18 15V28.5" stroke="#064E3B" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="18" cy="8.5" r="2.2" fill="#FBBF24" />
  </svg>
);

export const SubjectSvgIcon: React.FC<{ subject: SubjectId; className?: string }> = ({
  subject,
  className = 'h-7 w-7',
}) => {
  switch (subject) {
    case 'math':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" rx="6" stroke="currentColor" strokeWidth="2" />
          <path
            d="M8 9.5H12.5M10.25 7.25V11.75M15.5 9.5H20M8 17L12 21M12 17L8 21M15.5 17.75H20M15.5 20.25H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'evs':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 24V12M14 12C14 7.5 18.5 4.5 23 5.5C23 10.5 19.5 13.5 14 12ZM14 16C14 11.5 9.5 8.5 5 9.5C5 14.5 8.5 17.5 14 16Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'english':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M4 6.5C4 5.4 4.9 4.5 6 4.5H13V23.5H6C4.9 23.5 4 22.6 4 21.5V6.5Z" stroke="currentColor" strokeWidth="2" />
          <path d="M24 6.5C24 5.4 23.1 4.5 22 4.5H15V23.5H22C23.1 23.5 24 22.6 24 21.5V6.5Z" stroke="currentColor" strokeWidth="2" />
          <path d="M7 10H10.5M7 14H10.5M17.5 10H21M17.5 14H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'kannada':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.5" width="23" height="21" rx="5.5" stroke="currentColor" strokeWidth="2" />
          <text x="14" y="19" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="800">
            ಕ
          </text>
        </svg>
      );
    case 'hindi':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.5" width="23" height="21" rx="5.5" stroke="currentColor" strokeWidth="2" />
          <text x="14" y="19" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="800">
            अ
          </text>
        </svg>
      );
  }
};
