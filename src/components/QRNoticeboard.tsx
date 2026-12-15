import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import type { Lesson, Locale } from '../types'
import { t } from '../i18n/dictionary'

interface Props { lesson: Lesson; locale: Locale; onClose: () => void }

export default function QRNoticeboard({ lesson, locale, onClose }: Props) {
  const [qr, setQr] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    const link = `${window.location.origin}${window.location.pathname}#lesson=${encodeURIComponent(lesson.id)}`
    QRCode.toDataURL(link, { width: 220, margin: 1, color: { dark: '#172c27', light: '#ffffff' } })
      .then(setQr)
      .catch(() => setError(true))
  }, [lesson.id])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="notice-modal" role="dialog" aria-modal="true" aria-labelledby="notice-title">
        <button className="icon-button notice-close" onClick={onClose} aria-label={t(locale, 'close')}>✕</button>
        <div className="notice-print-card">
          <span className="notice-logo">🌱 VidyaSetu</span>
          <p className="eyebrow">{t(locale, 'noticeboard')}</p>
          <h2 id="notice-title">{lesson.title[locale]}</h2>
          <p>Class {lesson.grade} · {lesson.subject}</p>
          {qr ? <img className="qr-image" src={qr} alt={`QR code for ${lesson.title[locale]}`} /> : error ? <p role="alert">QR code could not be generated.</p> : <div className="qr-placeholder">Preparing QR…</div>}
          <p className="notice-instruction">Scan to open this lesson<br />Works best when shared on your school LAN.</p>
          <small>English · ಕನ್ನಡ · हिन्दी</small>
        </div>
        <button className="button button-primary print-button" onClick={() => window.print()}>{t(locale, 'print')}</button>
      </section>
    </div>
  )
}
