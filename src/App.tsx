import { useEffect, useState } from 'react';
import {
  GradeNumber,
  LanguageFilter,
  StudentTab,
  SubjectId,
  ThemeMode,
  UiLanguage,
  UserRole,
} from './types.ts';
import { TRANSLATIONS } from './i18n/translations.ts';
import { CATALOG_LESSONS } from './data/catalog.ts';
import { AppShell } from './components/AppShell.tsx';
import { StudentHome } from './components/StudentHome.tsx';

const PREFS_KEY = 'vidyasetu_phase1_prefs_v1';

interface Phase1Prefs {
  uiLang: UiLanguage;
  themeMode: ThemeMode;
  isOfflineMode: boolean;
  activeRole: UserRole;
  selectedGrade: GradeNumber;
  languageFilter: LanguageFilter;
}

function loadPrefs(): Phase1Prefs {
  const defaults: Phase1Prefs = {
    uiLang: 'en',
    themeMode: 'light',
    isOfflineMode: true,
    activeRole: 'student',
    selectedGrade: 2,
    languageFilter: 'all',
  };
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

export default function App() {
  const initial = loadPrefs();
  const [uiLang, setUiLang] = useState<UiLanguage>(initial.uiLang);
  const [themeMode, setThemeMode] = useState<ThemeMode>(initial.themeMode);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(initial.isOfflineMode);
  const [activeRole, setActiveRole] = useState<UserRole>(initial.activeRole);
  const [activeTab, setActiveTab] = useState<StudentTab>('learn');
  const [selectedGrade, setSelectedGrade] = useState<GradeNumber>(initial.selectedGrade);
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>(initial.languageFilter);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [themeMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          uiLang,
          themeMode,
          isOfflineMode,
          activeRole,
          selectedGrade,
          languageFilter,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [uiLang, themeMode, isOfflineMode, activeRole, selectedGrade, languageFilter]);

  const t = TRANSLATIONS[uiLang];

  const handleRoleChange = (role: UserRole) => {
    setActiveRole(role);
    if (role === 'student') {
      setActiveTab('learn');
    }
  };

  return (
    <AppShell
      t={t}
      uiLang={uiLang}
      onChangeLang={setUiLang}
      themeMode={themeMode}
      onToggleTheme={() => setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
      isOfflineMode={isOfflineMode}
      onToggleOffline={() => setIsOfflineMode((prev) => !prev)}
      activeRole={activeRole}
      onChangeRole={handleRoleChange}
      activeTab={activeTab}
      onChangeTab={setActiveTab}
    >
      {activeRole === 'student' && activeTab === 'learn' ? (
        <StudentHome
          t={t}
          uiLang={uiLang}
          lessons={CATALOG_LESSONS}
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
          languageFilter={languageFilter}
          onSelectLanguageFilter={setLanguageFilter}
          selectedSubject={selectedSubject}
          onSelectSubject={(subj) =>
            setSelectedSubject((prev) => (prev === subj ? null : subj))
          }
        />
      ) : (
        <div className="rounded-2xl border-[1.5px] border-[var(--vs-border)] bg-[var(--vs-card)] p-6 text-center space-y-3">
          <p className="font-mono-tabular text-xs font-extrabold uppercase tracking-wider text-[var(--vs-text-muted)]">
            {t.demoBar.roles[activeRole]}
            {activeRole === 'student' ? ` · ${t.bottomNav[activeTab]}` : ''}
          </p>
          <h2 className="text-xl font-extrabold text-[var(--vs-text)]">
            {t.phasePlaceholder.title}
          </h2>
          <p className="mx-auto max-w-md text-sm text-[var(--vs-text-muted)]">
            {t.phasePlaceholder.subtitle}
          </p>
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setActiveRole('student');
                setActiveTab('learn');
              }}
              className="min-h-[48px] rounded-xl px-5 py-2.5 text-sm font-extrabold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--vs-forest)' }}
            >
              {t.phasePlaceholder.backToLearn}
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
