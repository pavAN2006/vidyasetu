import React from 'react';
import { Zap } from 'lucide-react';
import { ContentLanguage } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';

interface FilterBoxProps {
  t: UiTranslation;
  selectedLanguage: ContentLanguage | 'all';
  onSelectLanguage: (lang: ContentLanguage | 'all') => void;
  smallestOnly: boolean;
  onToggleSmallest: () => void;
}

export const FilterBox: React.FC<FilterBoxProps> = ({
  t,
  selectedLanguage,
  onSelectLanguage,
  smallestOnly,
  onToggleSmallest,
}) => {
  const pills: Array<{ id: ContentLanguage | 'all'; label: string }> = [
    { id: 'all', label: t.home.filterAll },
    { id: 'en', label: t.contentLanguages.en },
    { id: 'kn', label: t.contentLanguages.kn },
    { id: 'hi', label: t.contentLanguages.hi },
  ];

  return (
    <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] p-4">
      <p className="text-xs font-bold text-[#475569] dark:text-slate-300 mb-3">
        {t.home.filterTitle}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {pills.map((pill) => {
          const active = selectedLanguage === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => onSelectLanguage(pill.id)}
              aria-pressed={active}
              className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap border cursor-pointer transition-colors indic-safe ${
                active
                  ? 'bg-[#E6F4EE] text-[#064E3B] border-[#A7F3D0] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-slate-100 dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
              }`}
            >
              {pill.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onToggleSmallest}
          aria-pressed={smallestOnly}
          className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors indic-safe ${
            smallestOnly
              ? 'bg-[#E6F4EE] text-[#064E3B] border-2 border-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]'
              : 'bg-[#E6F4EE] text-[#064E3B] border border-[#A7F3D0] dark:bg-[#114B3B]/70 dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
          }`}
        >
          <Zap className="w-3.5 h-3.5 shrink-0" />
          <span>{t.home.filterSmallest}</span>
        </button>
      </div>
    </div>
  );
};
