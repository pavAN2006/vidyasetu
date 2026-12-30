import React from 'react';
import {
  Archive,
  BookOpen,
  CheckCircle2,
  Home,
  MessageSquare,
  Moon,
  Play,
  RotateCcw,
  Star,
  Sun,
  Zap,
} from 'lucide-react';
import { StudentTab, ThemeMode, UiLanguage, UserRole } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';
import { StarJarSvg } from './KidIllustrations.tsx';

interface AppShellProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  onSelectLanguage: (lang: UiLanguage) => void;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  activeRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  studentTab: StudentTab;
  onSelectStudentTab: (tab: StudentTab) => void;
  stars: number;
  streakDays: number;
  bookmarkCount: number;
  onClickHome: () => void;
  onResetDemo: () => void;
  toastMessage: string | null;
  hideSubHeaderAndNav?: boolean;
  children: React.ReactNode;
}

const LANG_OPTIONS: Array<{ code: UiLanguage; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'kn', label: 'ಕ' },
  { code: 'hi', label: 'हि' },
];

const ROLES: UserRole[] = ['student', 'teacher', 'admin', 'officer'];

export const AppShell: React.FC<AppShellProps> = ({
  t,
  uiLanguage,
  onSelectLanguage,
  themeMode,
  onToggleTheme,
  activeRole,
  onSelectRole,
  studentTab,
  onSelectStudentTab,
  stars,
  streakDays,
  bookmarkCount,
  onClickHome,
  onResetDemo,
  toastMessage,
  hideSubHeaderAndNav = false,
  children,
}) => {
  const navItems: Array<{
    id: StudentTab;
    label: string;
    Icon: React.FC<{ className?: string }>;
    activeCls: string;
    iconBg: string;
  }> = [
    {
      id: 'home',
      label: 'Home',
      Icon: Home,
      activeCls:
        'bg-[#ECFDF5] text-[#065F46] border-[#059669] dark:bg-[#0F2B22] dark:text-[#6EE7B7] dark:border-[#10B981]',
      iconBg: 'bg-[#059669] text-white',
    },
    {
      id: 'learn',
      label: t.kidsUi.sidebar.library,
      Icon: BookOpen,
      activeCls:
        'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B] dark:bg-[#2E2514] dark:text-[#FDE68A] dark:border-[#F59E0B]',
      iconBg: 'bg-[#F59E0B] text-white',
    },
    {
      id: 'activities',
      label: t.kidsUi.sidebar.playLearn,
      Icon: Play,
      activeCls:
        'bg-[#FCE7F3] text-[#9D174D] border-[#EC4899] dark:bg-[#2E1926] dark:text-[#FBCFE8] dark:border-[#EC4899]',
      iconBg: 'bg-[#EC4899] text-white',
    },
    {
      id: 'bookmarks',
      label: t.kidsUi.sidebar.myShelf,
      Icon: Archive,
      activeCls:
        'bg-[#EDE9FE] text-[#5B21B6] border-[#7C3AED] dark:bg-[#251B3A] dark:text-[#DDD6FE] dark:border-[#7C3AED]',
      iconBg: 'bg-[#7C3AED] text-white',
    },
    {
      id: 'qa',
      label: t.kidsUi.sidebar.askTeacher,
      Icon: MessageSquare,
      activeCls:
        'bg-[#E0F2FE] text-[#075985] border-[#0284C7] dark:bg-[#10263A] dark:text-[#BAE6FD] dark:border-[#0284C7]',
      iconBg: 'bg-[#0284C7] text-white',
    },
  ];

  const renderLanguageButtons = () => (
    <div className="flex items-center gap-1" role="group" aria-label={t.header.languageLabel}>
      {LANG_OPTIONS.map((opt) => {
        const active = uiLanguage === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onSelectLanguage(opt.code)}
            aria-pressed={active}
            className={`w-10 h-10 rounded-2xl text-sm font-extrabold transition-all active:scale-95 cursor-pointer flex items-center justify-center border-2 ${
              active
                ? 'bg-[#ECFDF5] text-[#059669] border-[#059669] dark:bg-[#0F2B22] dark:text-[#6EE7B7] dark:border-[#10B981]'
                : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#1E2636] dark:text-slate-200 dark:border-[#334155]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex bg-[#FAF9F5] text-[#1E293B] dark:bg-[#141923] dark:text-[#F8FAFC]">
      {/* LEFT VISUAL SIDEBAR (Tablet/Desktop md+) */}
      {!hideSubHeaderAndNav && activeRole === 'student' && (
        <aside className="hidden md:flex w-56 shrink-0 flex-col justify-between bg-white dark:bg-[#1B2230] border-r-2 border-amber-100 dark:border-slate-800 p-4 sticky top-0 h-screen no-print">
          <div className="space-y-6">
            {/* Brand */}
            <button
              type="button"
              onClick={onClickHome}
              aria-label={t.header.homeAriaLabel}
              className="flex items-center gap-2.5 text-left cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#059669] border-b-4 border-[#047857] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-[#0F172A] dark:text-white leading-none">
                {t.header.brand}
              </span>
            </button>

            {/* 4 Colorful Icon Tabs */}
            <nav className="space-y-2" aria-label="Student sidebar navigation">
              {navItems.map(({ id, label, Icon, activeCls, iconBg }) => {
                const active = studentTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectStudentTab(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full min-h-[52px] px-3 py-2 rounded-2xl border-2 border-b-4 flex items-center gap-3 text-sm font-extrabold text-left cursor-pointer active:scale-95 transition-all indic-safe ${
                      active
                        ? activeCls
                        : 'bg-[#FAF9F5] border-transparent text-[#475569] hover:border-slate-200 dark:bg-[#141923] dark:text-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Star Jar & Reading List Card */}
          <div className="rounded-3xl bg-[#FEF3C7] dark:bg-[#2A2214] border-2 border-[#F59E0B] border-b-4 p-3.5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <StarJarSvg className="w-10 h-11 shrink-0" />
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-[#92400E] dark:text-[#FDE68A]">
                  {t.kidsUi.sidebar.starJar}
                </p>
                <p className="text-sm font-black text-[#0F172A] dark:text-white leading-tight flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  {stars} · <Zap className="w-3.5 h-3.5 text-[#D97706]" />
                  {streakDays}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectStudentTab('bookmarks')}
              className="w-full min-h-[44px] px-2 py-1.5 rounded-xl bg-[#059669] border-b-2 border-[#047857] text-white text-[11px] font-extrabold cursor-pointer active:scale-95 transition-transform indic-safe"
            >
              {t.kidsUi.sidebar.myShelf} ({bookmarkCount})
            </button>
          </div>
        </aside>
      )}

      {/* RIGHT COLUMN: HEADER + ROLE STRIP + MAIN CONTENT */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white/95 dark:bg-[#1B2230] border-b-2 border-slate-200/80 dark:border-slate-800 no-print">
          <div className="mx-auto max-w-6xl px-4 py-2.5 flex items-center justify-between gap-2">
            {/* Mobile / Non-student Logo */}
            <button
              type="button"
              onClick={onClickHome}
              aria-label={t.header.homeAriaLabel}
              className={`flex items-center gap-2 min-w-0 cursor-pointer active:scale-95 transition-transform ${
                !hideSubHeaderAndNav && activeRole === 'student' ? 'md:invisible' : ''
              }`}
            >
              <div className="w-9 h-9 rounded-2xl bg-[#059669] border-b-2 border-[#047857] flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black text-[#0F172A] dark:text-white leading-none">
                {t.header.brand}
              </span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={t.header.toggleTheme}
                className="w-11 h-11 rounded-2xl bg-[#FAF9F5] dark:bg-[#141923] border-2 border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center text-[#334155] dark:text-amber-300 cursor-pointer active:scale-95"
              >
                {themeMode === 'light' ? (
                  <Moon className="w-[18px] h-[18px]" />
                ) : (
                  <Sun className="w-[18px] h-[18px]" />
                )}
              </button>

              <div className="hidden sm:flex">{renderLanguageButtons()}</div>
            </div>
          </div>

          {/* Mobile Language Row */}
          <div className="sm:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-1.5 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {t.header.languageLabel}
            </span>
            {renderLanguageButtons()}
          </div>
        </header>

        {/* Compact DEMO VIEW Role Switcher */}
        {!hideSubHeaderAndNav && (
          <div className="bg-[#FAF9F5] dark:bg-[#141923] border-b border-slate-200/70 dark:border-slate-800 no-print">
            <div className="mx-auto max-w-6xl px-3 sm:px-4 py-2 flex items-center gap-2">
              <span className="hidden md:inline text-[11px] font-black uppercase tracking-wider text-[#64748B] dark:text-slate-400 mr-1 shrink-0">
                {t.demoStrip.label}
              </span>
              <div className="flex overflow-x-auto no-scrollbar gap-1.5 w-full md:w-auto">
                {ROLES.map((role) => {
                  const active = activeRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => onSelectRole(role)}
                      aria-pressed={active}
                      className={`min-h-[44px] shrink-0 px-3 sm:px-3.5 py-1 rounded-2xl text-[11px] sm:text-xs font-extrabold border-2 cursor-pointer transition-all active:scale-95 whitespace-nowrap indic-safe ${
                        active
                          ? 'bg-[#ECFDF5] text-[#059669] border-[#059669] dark:bg-[#0F2B22] dark:text-[#6EE7B7] dark:border-[#10B981]'
                          : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#1B2230] dark:text-slate-300 dark:border-[#334155]'
                      }`}
                    >
                      <span className="hidden sm:inline">{t.demoStrip.roles[role]}</span>
                      <span className="sm:hidden">{t.demoStrip.mobileRoles[role][0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Sync Toast */}
        {toastMessage && (
          <div className="mx-auto w-full max-w-6xl px-4 pt-3 no-print">
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2B22] dark:text-[#6EE7B7] px-4 py-2.5 text-xs font-extrabold flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toastMessage}</span>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main
          className={`flex-1 mx-auto w-full max-w-6xl px-3 sm:px-4 py-4 sm:py-5 min-w-0 ${
            !hideSubHeaderAndNav && activeRole === 'student' ? 'pb-20 md:pb-6' : 'pb-6'
          }`}
        >
          {children}
        </main>

        {/* Footer */}
        {!hideSubHeaderAndNav && (
          <footer
            className={`border-t border-slate-200 dark:border-slate-800 px-3 sm:px-4 py-3 text-xs text-[#64748B] dark:text-slate-400 no-print ${
              activeRole === 'student' ? 'pb-20 md:pb-5' : 'pb-5'
            }`}
          >
            <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">{t.footer.tagline}</span>
              <button
                type="button"
                onClick={onResetDemo}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1 rounded-xl border-2 border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1B2230] text-xs font-bold text-[#475569] dark:text-slate-300 cursor-pointer active:scale-95 whitespace-nowrap indic-safe"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>{t.footer.resetDemo}</span>
              </button>
            </div>
          </footer>
        )}
      </div>

      {/* Mobile Bottom Icon Bar (< 768px) */}
      {!hideSubHeaderAndNav && activeRole === 'student' && (
        <nav
          aria-label="Student mobile navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white dark:bg-[#1B2230] border-t-2 border-slate-200 dark:border-slate-800 no-print"
        >
          <div className="h-full px-1.5 py-1 grid grid-cols-5 gap-1">
            {navItems.map(({ id, label, Icon, activeCls, iconBg }) => {
              const active = studentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectStudentTab(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-1 py-0.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold cursor-pointer active:scale-95 transition-all indic-safe ${
                    active ? activeCls : 'border-transparent text-[#475569] dark:text-slate-300'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-xl flex items-center justify-center ${
                      active ? iconBg : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate max-w-full leading-none">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};
