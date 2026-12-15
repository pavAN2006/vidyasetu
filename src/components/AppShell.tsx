import React from 'react';
import { BookOpen, Shapes, FolderDown, MessageSquare, Moon, Sun } from 'lucide-react';
import { StudentTab, ThemeMode, UiLanguage, UserRole } from '../types.ts';
import { TranslationDictionary } from '../i18n/translations.ts';
import { VidyaSetuLogoIcon } from './SubjectIcons.tsx';

interface AppShellProps {
  t: TranslationDictionary;
  uiLang: UiLanguage;
  onChangeLang: (lang: UiLanguage) => void;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  isOfflineMode: boolean;
  onToggleOffline: () => void;
  activeRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  activeTab: StudentTab;
  onChangeTab: (tab: StudentTab) => void;
  children: React.ReactNode;
}

const ROLES: UserRole[] = ['student', 'teacher', 'school_admin', 'education_officer'];
const LANGS: Array<{ code: UiLanguage; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'kn', label: 'ಕ' },
  { code: 'hi', label: 'हि' },
];

export const AppShell: React.FC<AppShellProps> = ({
  t,
  uiLang,
  onChangeLang,
  themeMode,
  onToggleTheme,
  isOfflineMode,
  onToggleOffline,
  activeRole,
  onChangeRole,
  activeTab,
  onChangeTab,
  children,
}) => {
  const bottomNavItems: Array<{
    id: StudentTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'learn', label: t.bottomNav.learn, Icon: BookOpen },
    { id: 'activities', label: t.bottomNav.activities, Icon: Shapes },
    { id: 'vault', label: t.bottomNav.vault, Icon: FolderDown },
    { id: 'qa', label: t.bottomNav.qa, Icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--vs-canvas)] text-[var(--vs-text)]">
      {/* 1. TOP BAR */}
      <header className="sticky top-0 z-30 border-b-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          {/* Left: VidyaSetu Logo + / DIGITAL CLASSROOM */}
          <button
            type="button"
            onClick={() => {
              onChangeRole('student');
              onChangeTab('learn');
            }}
            className="flex min-h-[48px] items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <VidyaSetuLogoIcon className="h-9 w-9 shrink-0" />
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[var(--vs-text)]">
                {t.brand.name}
              </span>
              <span className="hidden md:inline-block font-mono-tabular text-[11px] font-bold tracking-wider text-[var(--vs-text-muted)]">
                / {t.brand.subtitle}
              </span>
            </div>
          </button>

          {/* Right: Offline/Synced Pill, Dark Mode Moon Toggle, EN | ಕ | हि Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Offline / Synced Status Toggle Pill */}
            <button
              type="button"
              onClick={onToggleOffline}
              aria-pressed={isOfflineMode}
              className="inline-flex min-h-[44px] sm:min-h-[48px] items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: isOfflineMode ? 'var(--vs-offline-bg)' : 'var(--vs-synced-bg)',
                color: isOfflineMode ? 'var(--vs-offline-text)' : 'var(--vs-synced-text)',
                borderColor: isOfflineMode ? 'var(--vs-offline-border)' : 'var(--vs-synced-border)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{
                  backgroundColor: isOfflineMode ? 'var(--vs-offline-text)' : 'var(--vs-synced-text)',
                }}
                aria-hidden="true"
              />
              <span>{isOfflineMode ? t.status.offline : t.status.synced}</span>
            </button>

            {/* Dark Mode Moon/Sun Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeMode === 'light' ? t.status.toggleDark : t.status.toggleLight}
              title={themeMode === 'light' ? t.status.toggleDark : t.status.toggleLight}
              className="flex min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] items-center justify-center rounded-xl border-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card)] text-[var(--vs-text)] hover:bg-[var(--vs-card-muted)] cursor-pointer shrink-0"
            >
              {themeMode === 'light' ? (
                <Moon className="h-4.5 w-4.5" />
              ) : (
                <Sun className="h-4.5 w-4.5 text-amber-300" />
              )}
            </button>

            {/* 1-Tap Language Switcher: EN | ಕ | हि */}
            <div
              className="inline-flex items-center rounded-xl border-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card-muted)] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LANGS.map((l) => {
                const isActive = uiLang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => onChangeLang(l.code)}
                    aria-pressed={isActive}
                    className="min-h-[40px] sm:min-h-[44px] min-w-[36px] sm:min-w-[40px] rounded-lg px-2.5 text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer"
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--vs-class-active-bg)',
                            color: 'var(--vs-class-active-text)',
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: 'var(--vs-text-muted)',
                          }
                    }
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. DEMO VIEW 4-ROLE SWITCHER STRIP */}
        <div className="border-t-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card-muted)]">
          <div className="mx-auto flex max-w-5xl items-center gap-2.5 overflow-x-auto px-3 py-2 sm:px-6">
            <span className="font-mono-tabular text-[11px] font-extrabold tracking-wider text-[var(--vs-text-muted)] whitespace-nowrap shrink-0">
              {t.demoBar.label}
            </span>
            <div
              className="inline-flex items-center gap-1 rounded-xl border-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card)] p-1"
              role="group"
              aria-label={t.demoBar.label}
            >
              {ROLES.map((role) => {
                const isActive = activeRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onChangeRole(role)}
                    aria-pressed={isActive}
                    className="min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--vs-mint)',
                            color: 'var(--vs-mint-text)',
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: 'var(--vs-text-muted)',
                          }
                    }
                  >
                    {t.demoBar.roles[role]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT (with bottom padding for fixed Mobile/Student Bottom Nav) */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-3 pt-4 pb-24 sm:px-6 sm:pt-6">
        {children}
      </main>

      {/* 3. PERSISTENT STUDENT BOTTOM NAVIGATION (4 Tabs: Learn, Activities, Offline Vault, Q&A) */}
      {activeRole === 'student' && (
        <nav
          aria-label="Student navigation"
          className="fixed bottom-0 left-0 right-0 z-30 border-t-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card)]"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-4 gap-1 px-2 py-1.5 sm:px-6">
            {bottomNavItems.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTab(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer"
                  style={
                    isActive
                      ? {
                          backgroundColor: 'var(--vs-mint)',
                          color: 'var(--vs-mint-text)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          color: 'var(--vs-text-muted)',
                        }
                  }
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  <span className="truncate max-w-full">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};
