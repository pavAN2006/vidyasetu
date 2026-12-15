import { useEffect, useState } from 'react'
import { saveUploadFile } from '../data/offlineFiles'
import { t } from '../i18n/dictionary'
import type { LanguageTag, Locale, Resource, Role, Subject } from '../types'

interface Props {
  locale: Locale
  role: Extract<Role, 'teacher' | 'officer'>
  onClose: () => void
  onSave: (resource: Resource) => void
}

const subjects: Subject[] = ['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi']
const languages: LanguageTag[] = ['English', 'Kannada', 'Hindi', 'Bilingual']

export default function ResourceUpload({ locale, role, onClose, onSave }: Props) {
  const [step, setStep] = useState(1)
  const [title, setTitle] = useState('')
  const [grade, setGrade] = useState(1)
  const [subject, setSubject] = useState<Subject>('Mathematics')
  const [language, setLanguage] = useState<LanguageTag>('English')
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')

  useEffect(() => {
    if (!file || file.type !== 'image/svg+xml') {
      setPreviewUrl('')
      return
    }
    let active = true
    const sourceUrl = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      try {
        if (!active) return
        const scale = Math.min(1, 128 / image.naturalWidth, 128 / image.naturalHeight)
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
        const context = canvas.getContext('2d')
        if (context) {
          context.drawImage(image, 0, 0, canvas.width, canvas.height)
          setPreviewUrl(canvas.toDataURL('image/png'))
        }
      } catch {
        if (active) setPreviewUrl('')
      } finally {
        URL.revokeObjectURL(sourceUrl)
      }
    }
    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl)
      if (active) setPreviewUrl('')
    }
    image.src = sourceUrl
    return () => {
      active = false
      image.src = ''
      URL.revokeObjectURL(sourceUrl)
    }
  }, [file])

  function selectFile(selected: File | undefined) {
    setError('')
    if (!selected) return
    if (selected.size >= 5 * 1024 * 1024) {
      setFile(null)
      setError('Please choose a file smaller than 5 MB.')
      return
    }
    setFile(selected)
  }

  async function submit() {
    if (!file) return
    setSaving(true)
    setError('')
    const id = globalThis.crypto?.randomUUID?.() ?? `upload-${Date.now()}-${Math.random().toString(36).slice(2)}`
    try {
      await saveUploadFile(id, file)
      onSave({
        id, title, grade, subject, language, fileName: file.name, fileSize: file.size,
        status: role === 'officer' ? 'approved' : 'pending',
        teacherPick: false, uploadedAt: new Date().toISOString(),
      })
      onClose()
    } catch {
      setError('Could not save this file for offline use. Please try a smaller file.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="upload-modal" role="dialog" aria-modal="true" aria-labelledby="upload-title">
        <div className="modal-heading"><div><p className="eyebrow">{t(locale, 'uploadSteps')} {step} / 3</p><h2 id="upload-title">{t(locale, 'uploadResource')}</h2><p>{t(locale, 'uploadIntro')}</p></div><button className="icon-button" onClick={onClose} aria-label={t(locale, 'close')}>✕</button></div>
        <div className="steps-indicator" aria-hidden="true"><span className={step >= 1 ? 'current' : ''} /><span className={step >= 2 ? 'current' : ''} /><span className={step >= 3 ? 'current' : ''} /></div>
        {step === 1 && <div className="upload-fields">
          <h3>{t(locale, 'metadata')}</h3>
          <label>{t(locale, 'title')}<input value={title} maxLength={70} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Counting seeds together" /></label>
          <div className="form-grid">
            <label>{t(locale, 'grade')}<select value={grade} onChange={(event) => setGrade(Number(event.target.value))}>{[1, 2, 3, 4, 5].map((number) => <option key={number} value={number}>Class {number}</option>)}</select></label>
            <label>{t(locale, 'subject')}<select value={subject} onChange={(event) => setSubject(event.target.value as Subject)}>{subjects.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <label>{t(locale, 'language')}<select value={language} onChange={(event) => setLanguage(event.target.value as LanguageTag)}>{languages.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>}
        {step === 2 && <div className="upload-fields">
          <h3>{t(locale, 'chooseFile')}</h3>
          <label className="file-drop">📎<span>{file ? file.name : 'PDF, image or SVG'}</span><input type="file" accept=".pdf,.png,.jpg,.jpeg,.svg" onChange={(event) => selectFile(event.target.files?.[0])} /></label>
          {file && <div className="file-preview">{previewUrl ? <img src={previewUrl} alt="SVG thumbnail preview" /> : <span className="preview-file">📄</span>}<span>{file.name} · {(file.size / 1024).toFixed(0)} KB</span></div>}
        </div>}
        {step === 3 && <div className="upload-review"><span className="review-icon">{previewUrl ? <img src={previewUrl} alt="" /> : '📚'}</span><div><h3>{title}</h3><p>Class {grade} · {subject} · {language}</p><p>{file?.name} · {file ? (file.size / 1024).toFixed(0) : 0} KB</p><small>{role === 'officer' ? t(locale, 'published') : 'Sent to your school admin for review'}</small></div></div>}
        {error && <p className="upload-error" role="alert">{error}</p>}
        <div className="modal-actions">
          {step > 1 && <button className="button button-soft" onClick={() => setStep(step - 1)}>{t(locale, 'back')}</button>}
          {step < 3 && <button className="button button-primary" disabled={step === 1 ? !title.trim() : !file} onClick={() => setStep(step + 1)}>{t(locale, 'continue')} →</button>}
          {step === 3 && <button className="button button-primary" disabled={saving} onClick={submit}>{saving ? 'Saving…' : t(locale, 'submit')}</button>}
        </div>
      </section>
    </div>
  )
}
