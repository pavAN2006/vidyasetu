import React from 'react';
import { Archive, BookOpen, CheckCircle2, MessageSquare, Moon, Play, RotateCcw, Sun } from 'lucide-react';
import { StudentTab, ThemeMode, UiLanguage, UserRole } from '../types.ts';
import { UiTranslation } from '../i18n/translations.ts';

interface AppShellProps {
  t: UiTranslation;
  uiLanguage: UiLanguage;
  onSelectLanguage: (lang: UiLanguage) => void;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  isOffline: boolean;
  onToggleNetwork: () => void;
  activeRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  studentTab: StudentTab;
  onSelectStudentTab: (tab: StudentTab) => void;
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
  isOffline,
  onToggleNetwork,
  activeRole,
  onSelectRole,
  studentTab,
  onSelectStudentTab,
  onClickHome,
  onResetDemo,
  toastMessage,
  hideSubHeaderAndNav = false,
  children,
}) => {
  const renderLanguageButtons = () => (
    <div className="flex items-center gap-1.5" role="group" aria-label={t.header.languageLabel}>
      {LANG_OPTIONS.map((opt) => {
        const active = uiLanguage === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onSelectLanguage(opt.code)}
            aria-pressed={active}
            className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors cursor-pointer flex items-center justify-center border ${
              active
                ? 'bg-[#E6F4EE] text-[#064E3B] border-[#A7F3D0] dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
                : 'bg-white text-[#334155] border-[#E2E8F0] hover:bg-slate-50 dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155] dark:hover:bg-slate-800'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">
      {/* TOP HEADER BAR */}
      <header className="bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClickHome}
            aria-label={t.header.homeAriaLabel}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer rounded-xl focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#064E3B] flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="text-[20px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-none">
                {t.header.brand}
              </span>
              <span className="hidden md:inline text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                {t.header.subtitle}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleNetwork}
              aria-label={isOffline ? t.header.offlineMode : t.header.syncedMode}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer border transition-colors ${
                isOffline
                  ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] dark:bg-[#292214] dark:text-[#FDE68A] dark:border-[#92400E]/50'
                  : 'bg-[#E6F4EE] text-[#065F46] border-[#A7F3D0] dark:bg-[#0F2922] dark:text-[#6EE7B7] dark:border-[#059669]/50'
              }`}
            >
              {isOffline ? t.header.offlineMode : t.header.syncedMode}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={t.header.toggleTheme}
              className="w-10 h-10 rounded-xl bg-[#F1F5F9] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center text-[#334155] dark:text-amber-300 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              {themeMode === 'light' ? (
                <Moon className="w-[18px] h-[18px]" />
              ) : (
                <Sun className="w-[18px] h-[18px]" />
              )}
            </button>

            <div className="hidden md:flex">{renderLanguageButtons()}</div>
          </div>
        </div>

        {/* Mobile Language Row */}
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-2 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
            {t.header.languageLabel}
          </span>
          {renderLanguageButtons()}
        </div>
      </header>

      {/* SUB-HEADER ROLE SWITCHER STRIP */}
      {!hideSubHeaderAndNav && (
        <div className="bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 no-print">
          <div className="mx-auto max-w-5xl px-4 py-2.5">
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                {t.demoStrip.label}
              </span>
              <div className="flex items-center gap-2 flex-wrap" role="group" aria-label={t.demoStrip.label}>
                {ROLES.map((role) => {
                  const active = activeRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => onSelectRole(role)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border cursor-pointer transition-colors indic-safe ${
                        active
                          ? 'bg-[#E6F4EE] text-[#064E3B] border-[#A7F3D0] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
                          : 'bg-white text-[#334155] border-[#E2E8F0] hover:bg-slate-50 dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                      }`}
                    >
                      {t.demoStrip.roles[role]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1.5 md:hidden" role="group" aria-label={t.demoStrip.label}>
              {ROLES.map((role) => {
                const active = activeRole === role;
                const lines = t.demoStrip.mobileRoles[role];
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onSelectRole(role)}
                    aria-pressed={active}
                    className={`min-h-[48px] px-1.5 py-1.5 rounded-xl text-[11px] leading-[1.3] font-semibold border cursor-pointer flex flex-col items-center justify-center text-center transition-colors ${
                      active
                        ? 'bg-[#E6F4EE] text-[#064E3B] border-[#A7F3D0] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7] dark:border-[#6EE7B7]/40'
                        : 'bg-white text-[#334155] border-[#E2E8F0] dark:bg-[#1E293B] dark:text-slate-200 dark:border-[#334155]'
                    }`}
                  >
                    <span>{lines[0]}</span>
                    {lines[1] && <span>{lines[1]}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SYNC TOAST BANNER */}
      {toastMessage && (
        <div className="mx-auto w-full max-w-5xl px-4 pt-3 no-print">
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-[#A7F3D0] bg-[#E6F4EE] text-[#065F46] dark:bg-[#0F2922] dark:text-[#6EE7B7] dark:border-[#10B981]/50 px-4 py-2.5 text-xs font-bold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-6">{children}</main>

      {/* FOOTER */}
      {!hideSubHeaderAndNav && (
        <footer
          className={`border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-4 py-3 text-xs text-[#64748B] dark:text-slate-400 no-print ${
            activeRole === 'student' ? 'pb-24' : 'pb-5'
          }`}
        >
          <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-2">
            <span>{t.footer.tagline}</span>
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#334155] text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap indic-safe"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>{t.footer.resetDemo}</span>
            </button>
          </div>
        </footer>
      )}

      {/* BOTTOM NAVIGATION BAR */}
      {!hideSubHeaderAndNav && activeRole === 'student' && (
        <nav
          aria-label="Student navigation"
          className="fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800 no-print"
        >
          <div className="mx-auto max-w-5xl px-2 py-1.5 grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'learn', label: t.bottomNav.learn, Icon: BookOpen },
                { id: 'activities', label: t.bottomNav.activities, Icon: Play },
                { id: 'vault', label: t.bottomNav.vault, Icon: Archive },
                { id: 'qa', label: t.bottomNav.qa, Icon: MessageSquare },
              ] as Array<{ id: StudentTab; label: string; Icon: React.FC<{ className?: string }> }>
            ).map(({ id, label, Icon }) => {
              const active = studentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectStudentTab(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[48px] px-2 py-1.5 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-[11px] sm:text-xs whitespace-nowrap cursor-pointer transition-colors indic-safe ${
                    active
                      ? 'bg-[#E6F4EE] text-[#064E3B] font-bold dark:bg-[#114B3B] dark:text-[#6EE7B7]'
                      : 'text-[#475569] hover:bg-slate-100 font-medium dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};
