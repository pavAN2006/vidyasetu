import { useMemo, useState } from 'react'
import ActivityPanel from './components/ActivityPanel'
import AdminDashboard from './components/AdminDashboard'
import LessonReader from './components/LessonReader'
import QRNoticeboard from './components/QRNoticeboard'
import ResourceUpload from './components/ResourceUpload'
import TopBar from './components/TopBar'
import { lessons } from './data/lessons'
import { useLocalStorage } from './hooks/useLocalStorage'
import { t } from './i18n/dictionary'
import type { LanguageTag, Lesson, Locale, Resource, Role, Subject } from './types'

const subjectList: Subject[] = ['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi']
const languageList: LanguageTag[] = ['English', 'Kannada', 'Hindi', 'Bilingual']
const roleIcons: Record<Role, string> = { student: '🧒', teacher: '🧑‍🏫', admin: '🏫', officer: '🗺️' }

function App() {
  const [locale, setLocale] = useLocalStorage<Locale>('vidyasetu-locale', 'en')
  const [role, setRole] = useLocalStorage<Role>('vidyasetu-role', 'student')
  const [dark, setDark] = useLocalStorage('vidyasetu-dark', false)
  const [grade, setGrade] = useLocalStorage('vidyasetu-grade', 1)
  const [stars, setStars] = useLocalStorage('vidyasetu-stars', 0)
  const [activityCount, setActivityCount] = useLocalStorage('vidyasetu-activities', 0)
  const [completedLessonIds, setCompletedLessonIds] = useLocalStorage<string[]>('vidyasetu-completed-lessons', [])
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('vidyasetu-saved-lessons', [])
  const [resources, setResources] = useLocalStorage<Resource[]>('vidyasetu-resources', [])
  const [subject, setSubject] = useState<Subject | 'All'>('All')
  const [language, setLanguage] = useState<LanguageTag | 'All'>('All')
  const [search, setSearch] = useState('')
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(() => {
    const lessonId = new URLSearchParams(window.location.hash.slice(1)).get('lesson')
    return lessons.find((lesson) => lesson.id === lessonId) ?? null
  })
  const [qrLesson, setQrLesson] = useState<Lesson | null>(null)
  const [showUpload, setShowUpload] = useState(false)

  const shownLessons = useMemo(() => lessons.filter((lesson) => {
    const matchesGrade = lesson.grade === grade
    const matchesSubject = subject === 'All' || lesson.subject === subject
    const matchesLanguage = language === 'All' || lesson.language === language
    const matchesSearch = `${lesson.title[locale]} ${lesson.summary[locale]} ${lesson.subject}`.toLowerCase().includes(search.toLowerCase())
    return matchesGrade && matchesSubject && matchesLanguage && matchesSearch
  }), [grade, subject, language, locale, search])

  function reward() {
    setStars((current) => current + 1)
    setActivityCount((current) => current + 1)
  }

  function toggleSaved(id: string) {
    setSavedIds((current) => current.includes(id) ? current.filter((saved) => saved !== id) : [...current, id])
  }

  function completeLesson(id: string) {
    setCompletedLessonIds((current) => current.includes(id) ? current : [...current, id])
  }

  function reviewResource(id: string, status: 'approved' | 'rejected') {
    setResources((current) => current.map((resource) => resource.id === id ? { ...resource, status } : resource))
  }

  return (
    <div className={`app-shell ${dark ? 'theme-dark' : ''}`}>
      <TopBar locale={locale} onLocaleChange={setLocale} role={role} onRoleChange={setRole} dark={dark} onThemeChange={() => setDark(!dark)} />
      {role === 'student' ? <main className="student-main">
        <section className="welcome-hero">
          <div className="welcome-copy">
            <span className="hello-pill">{roleIcons.student} {t(locale, 'hello')}</span>
            <h1>{t(locale, 'subheading')}</h1>
            <p>{t(locale, 'offlineReady')} <span className="online-dot" /></p>
            <div className="hero-pills"><span>⭐ {stars} {t(locale, 'stars')}</span><span>📥 {savedIds.length} {t(locale, 'savedCount')}</span></div>
          </div>
          <div className="hero-illustration" aria-hidden="true"><span className="hero-sun">☀️</span><span className="hero-book">📗</span><span className="hero-plant">🌿</span><span className="hero-star">✨</span></div>
        </section>
        <section className="filter-section" aria-label="Lesson filters">
          <div className="filter-group">
            <div className="filter-label-row"><h2>{t(locale, 'classLabel')}</h2><span>Choose your class</span></div>
            <div className="grade-chips">{[1, 2, 3, 4, 5].map((item) => <button key={item} onClick={() => setGrade(item)} className={`grade-chip grade-${item} ${grade === item ? 'selected' : ''}`} aria-pressed={grade === item}><span>Class</span><strong>{item}</strong></button>)}</div>
          </div>
          <div className="filter-group subject-filter">
            <div className="filter-label-row"><h2>{t(locale, 'subjects')}</h2></div>
            <div className="subject-chips">
              <button className={subject === 'All' ? 'selected' : ''} onClick={() => setSubject('All')}>✨ {t(locale, 'allSubjects')}</button>
              {subjectList.map((item, index) => <button key={item} className={subject === item ? `selected subject-${index}` : ''} onClick={() => setSubject(item)}>{['🔢', '🌿', '🔤', 'ಅ', 'अ'][index]} {item}</button>)}
            </div>
          </div>
        </section>
        <section className="lesson-section">
          <div className="section-heading">
            <div><p className="eyebrow">📚 Class {grade} · {shownLessons.length} lessons</p><h2>{t(locale, 'lessons')}</h2></div>
            <div className="lesson-filters">
              <label className="select-filter"><span>{t(locale, 'languageFilter')}</span><select value={language} onChange={(event) => setLanguage(event.target.value as LanguageTag | 'All')}><option value="All">{t(locale, 'allLanguages')}</option>{languageList.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="search-box"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t(locale, 'search')} /></label>
            </div>
          </div>
          {shownLessons.length ? <div className="lesson-grid">
            {shownLessons.map((lesson) => <article className="lesson-card" key={lesson.id}>
              <div className={`lesson-card-art art-${lesson.grade}`}><span>{lesson.emoji}</span><div className="lesson-grade-badge">Class {lesson.grade}</div><span className="lesson-card-sparkle" aria-hidden="true">✦</span></div>
              <div className="lesson-card-content"><div className="lesson-meta"><span className="subject-label">{lesson.subject}</span><span className="language-tag">{lesson.language}</span></div><h3>{lesson.title[locale]}</h3><p>{lesson.summary[locale]}</p>
                <div className="lesson-card-footer"><button className="button button-primary" onClick={() => setActiveLesson(lesson)}>{t(locale, 'openLesson')} <span>→</span></button><button className="icon-button qr-trigger" onClick={() => setQrLesson(lesson)} aria-label={`${t(locale, 'noticeboard')}: ${lesson.title[locale]}`} title={t(locale, 'noticeboard')}>▦</button></div>
              </div>
            </article>)}
          </div> : <div className="empty-state"><span>🔎</span><p>{t(locale, 'noLessons')}</p></div>}
        </section>
        <ActivityPanel locale={locale} onStar={reward} />
        <section className="offline-vault">
          <div className="vault-icon">📥</div><div><h2>{t(locale, 'savedArea')}</h2><p>{savedIds.length ? `${savedIds.length} ${t(locale, 'savedCount')} ready on this device.` : 'Save a lesson to keep it close, even without a signal.'}</p></div>
          <div className="vault-list">{savedIds.map((id) => {
            const lesson = lessons.find((item) => item.id === id)
            return lesson ? <button key={id} onClick={() => setActiveLesson(lesson)}>{lesson.emoji} {lesson.title[locale]} <span>Open →</span></button> : null
          })}</div>
        </section>
      </main> : role === 'teacher' || role === 'officer' ? <main className="role-main">
        <section className="role-hero teacher-hero">
          <div><p className="eyebrow">{roleIcons[role]} {role === 'officer' ? 'District workspace' : 'Teacher workspace'}</p><h1>{role === 'officer' ? t(locale, 'district') : t(locale, 'uploadResource')}</h1><p>{role === 'officer' ? 'Share trusted learning resources directly with local classrooms.' : t(locale, 'uploadIntro')}</p><button className="button button-primary" onClick={() => setShowUpload(true)}>＋ {t(locale, 'uploadResource')}</button></div>
          <div className="role-hero-art" aria-hidden="true">{role === 'officer' ? '🗺️' : '🧑‍🏫'}</div>
        </section>
        <div className="teacher-info"><span>📡</span><div><strong>{t(locale, 'offlineReady')}</strong><p>{role === 'officer' ? t(locale, 'published') : 'Teacher uploads are saved offline and sent to your school admin queue.'}</p></div></div>
        <section className="admin-section">
          <div className="section-heading"><div><p className="eyebrow">🗂️ {resources.length} shared</p><h2>{role === 'officer' ? 'District resources' : 'Your shared resources'}</h2></div></div>
          {resources.length ? <div className="resource-list">{resources.map((resource) => <article className="resource-row" key={resource.id}><div className="resource-file-icon">📎</div><div className="resource-detail"><h3>{resource.title}</h3><p>Class {resource.grade} · {resource.subject} · {resource.language}</p><small>{resource.fileName} · {(resource.fileSize / 1024).toFixed(0)} KB</small></div><span className={`status-badge status-${resource.status}`}>{t(locale, resource.status)}</span>{resource.teacherPick && <span className="teacher-pick-badge">⭐ {t(locale, 'teacherPick')}</span>}</article>)}</div> : <div className="empty-state"><span>📚</span><p>No resources yet. Share a learning activity with your school.</p></div>}
        </section>
        {role === 'officer' && <AdminDashboard locale={locale} resources={resources} onReview={reviewResource} onTeacherPick={(id) => setResources((current) => current.map((item) => item.id === id ? { ...item, teacherPick: !item.teacherPick } : item))} completedLessonIds={completedLessonIds} stars={stars} activities={activityCount} district />}
      </main> : <AdminDashboard locale={locale} resources={resources} onReview={reviewResource} onTeacherPick={(id) => setResources((current) => current.map((item) => item.id === id ? { ...item, teacherPick: !item.teacherPick } : item))} completedLessonIds={completedLessonIds} stars={stars} activities={activityCount} />}
      <footer className="app-footer"><span>🌱 VidyaSetu</span><span>Learn together, grow together.</span><span>English · ಕನ್ನಡ · हिन्दी</span></footer>
      {activeLesson && <LessonReader lesson={activeLesson} locale={locale} isSaved={savedIds.includes(activeLesson.id)} onSave={() => toggleSaved(activeLesson.id)} onComplete={() => completeLesson(activeLesson.id)} onClose={() => setActiveLesson(null)} />}
      {qrLesson && <QRNoticeboard lesson={qrLesson} locale={locale} onClose={() => setQrLesson(null)} />}
      {showUpload && (role === 'teacher' || role === 'officer') && <ResourceUpload locale={locale} role={role} onClose={() => setShowUpload(false)} onSave={(resource) => setResources((current) => [resource, ...current])} />}
    </div>
  )
}

export default App
