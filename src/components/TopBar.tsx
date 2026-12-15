import type { Locale, Role } from '../types'
import { t } from '../i18n/dictionary'

interface Props {
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  role: Role
  onRoleChange: (role: Role) => void
  dark: boolean
  onThemeChange: () => void
}

const roles: Role[] = ['student', 'teacher', 'admin', 'officer']
const roleIcons: Record<Role, string> = { student: '🧒', teacher: '🧑‍🏫', admin: '🏫', officer: '🗺️' }
const locales: { id: Locale; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'kn', label: 'ಕನ್ನಡ' },
  { id: 'hi', label: 'हिन्दी' },
]

export default function TopBar({ locale, onLocaleChange, role, onRoleChange, dark, onThemeChange }: Props) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="VidyaSetu home">
        <span className="brand-mark">ವಿ</span>
        <span><strong>VidyaSetu</strong><small>{t(locale, 'tagline')}</small></span>
      </a>
      <div className="topbar-controls">
        <label className="role-select">
          <span className="sr-only">{t(locale, 'chooseRole')}</span>
          <span aria-hidden="true">{roleIcons[role]}</span>
          <select value={role} onChange={(event) => onRoleChange(event.target.value as Role)}>
            {roles.map((item) => <option key={item} value={item}>{t(locale, item)}</option>)}
          </select>
        </label>
        <div className="locale-switch" aria-label="Choose language">
          {locales.map((item) => (
            <button key={item.id} className={locale === item.id ? 'active' : ''} onClick={() => onLocaleChange(item.id)} aria-pressed={locale === item.id}>
              {item.label}
            </button>
          ))}
        </div>
        <button className="theme-toggle" onClick={onThemeChange} aria-label={dark ? t(locale, 'lightMode') : t(locale, 'darkMode')} title={dark ? t(locale, 'lightMode') : t(locale, 'darkMode')}>
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
