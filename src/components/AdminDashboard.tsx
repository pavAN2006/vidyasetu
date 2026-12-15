import { useState } from 'react'
import { getUploadFile } from '../data/offlineFiles'
import { lessons } from '../data/lessons'
import type { Locale, Resource } from '../types'
import { t } from '../i18n/dictionary'

interface Props {
  locale: Locale
  resources: Resource[]
  onReview: (id: string, status: 'approved' | 'rejected') => void
  onTeacherPick: (id: string) => void
  completedLessonIds: string[]
  stars: number
  activities: number
  district?: boolean
}

export default function AdminDashboard({ locale, resources, onReview, onTeacherPick, completedLessonIds, stars, activities, district = false }: Props) {
  const [fileError, setFileError] = useState('')
  const pending = resources.filter((resource) => resource.status === 'pending')
  const approved = resources.filter((resource) => resource.status === 'approved')

  async function downloadFile(resource: Resource) {
    setFileError('')
    try {
      const file = await getUploadFile(resource.id)
      if (!file) throw new Error('File is missing from this device.')
      const url = URL.createObjectURL(file)
      const link = document.createElement('a')
      link.href = url
      link.download = resource.fileName
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      setFileError('The uploaded file is not available on this device.')
    }
  }

  return (
    <main className="role-main">
      <section className="role-hero admin-hero">
        <div><p className="eyebrow">{district ? '📍' : '🛡️'} {district ? t(locale, 'district') : 'School workspace'}</p><h1>{district ? t(locale, 'district') : t(locale, 'moderation')}</h1><p>{district ? 'A simple, offline snapshot across Classes 1–5.' : 'Review teacher-shared resources for your school.'}</p></div>
        <div className="hero-art" aria-hidden="true">{district ? '🌾' : '🌟'}</div>
      </section>
      <section className="stats-row" aria-label="Learning statistics">
        <div className="stat-tile"><span>📚</span><strong>{approved.length}</strong><small>Published resources</small></div>
        <div className="stat-tile"><span>⭐</span><strong>{stars}</strong><small>{t(locale, 'stars')}</small></div>
        <div className="stat-tile"><span>🎮</span><strong>{activities}</strong><small>{t(locale, 'plays')}</small></div>
      </section>
      <section className="admin-section">
        <div className="section-heading"><div><p className="eyebrow">✍️ {pending.length} {t(locale, 'pending')}</p><h2>{t(locale, 'moderation')}</h2></div></div>
        {fileError && <p className="upload-error" role="alert">{fileError}</p>}
        {pending.length === 0 && <div className="empty-state"><span>☀️</span><p>{t(locale, 'noPending')}</p></div>}
        <div className="resource-list">
          {pending.map((resource) => <article className="resource-row" key={resource.id}>
            <div className="resource-file-icon">📎</div><div className="resource-detail"><h3>{resource.title}</h3><p>Class {resource.grade} · {resource.subject} · {resource.language}</p><small>{resource.fileName} · {(resource.fileSize / 1024).toFixed(0)} KB</small></div>
            <button className="button button-soft review-file-button" onClick={() => downloadFile(resource)}>⬇ Review file</button>
            <button className="button button-soft teacher-pick-button" onClick={() => onTeacherPick(resource.id)}>{resource.teacherPick ? '★ ' : '☆ '}{t(locale, 'teacherPick')}</button>
            <button className="button button-success" onClick={() => onReview(resource.id, 'approved')}>✓ {t(locale, 'approve')}</button>
            <button className="button button-danger" onClick={() => onReview(resource.id, 'rejected')}>× {t(locale, 'reject')}</button>
          </article>)}
        </div>
      </section>
      <section className="admin-section progress-section">
        <div className="section-heading"><div><p className="eyebrow">📊 {t(locale, 'progress')}</p><h2>{t(locale, 'classCompletion')}</h2></div></div>
        <div className="chart-card"><svg className="completion-chart" viewBox="0 0 640 220" role="img" aria-label={`${t(locale, 'classCompletion')}: Classes 1–5`}>
          {[1, 2, 3, 4, 5].map((grade, index) => {
            const gradeLessons = lessons.filter((lesson) => lesson.grade === grade)
            const completed = gradeLessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length
            const value = gradeLessons.length ? Math.round((completed / gradeLessons.length) * 100) : 0
            return <g key={grade}><rect x={36 + index * 120} y={172 - value} width="62" height={value} rx="12" fill={index % 2 ? '#f3a448' : '#40b79a'} /><text x={67 + index * 120} y="199" textAnchor="middle" fill="currentColor" fontSize="13">Class {grade}</text><text x={67 + index * 120} y={160 - value} textAnchor="middle" fill="currentColor" fontSize="12">{value}%</text></g>
          })}
        </svg><p>{t(locale, 'progress')} · {activities} {t(locale, 'plays')}</p></div>
      </section>
    </main>
  )
}
