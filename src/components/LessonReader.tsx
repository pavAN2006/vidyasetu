import { useState } from 'react'
import type { Lesson, Locale } from '../types'
import { t } from '../i18n/dictionary'

interface Props {
  lesson: Lesson
  locale: Locale
  isSaved: boolean
  onSave: () => void
  onComplete: () => void
  onClose: () => void
}

function speak(text: string, locale: Locale) {
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = locale === 'kn' ? 'kn-IN' : locale === 'hi' ? 'hi-IN' : 'en-IN'
  utterance.onerror = () => {
    if (utterance.lang !== 'en-IN') {
      const fallback = new SpeechSynthesisUtterance(text)
      fallback.lang = 'en-IN'
      window.speechSynthesis.speak(fallback)
    }
  }
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!)
}

function downloadSheet(lesson: Lesson, locale: Locale) {
  const title = escapeHtml(lesson.title[locale])
  const body = escapeHtml(lesson.body[locale])
  const questions = lesson.questions.map((question) => `<li>${escapeHtml(question.prompt[locale])}</li>`).join('')
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><h1>${title}</h1><p>${body}</p><h2>${escapeHtml(t(locale, 'quiz'))}</h2><ol>${questions}</ol>`
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${lesson.id}-activity.html`
  link.click()
  URL.revokeObjectURL(url)
}

export default function LessonReader({ lesson, locale, isSaved, onSave, onComplete, onClose }: Props) {
  const [fontSize, setFontSize] = useState(0)
  const [progress, setProgress] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [isComplete, setIsComplete] = useState(false)
  const sizes = ['1.08rem', '1.3rem', '1.55rem']

  function answerQuestion(questionIndex: number, answer: number) {
    const updatedAnswers = { ...answers, [questionIndex]: answer }
    setAnswers(updatedAnswers)
    if (!isComplete && lesson.questions.every((question, index) => updatedAnswers[index] === question.answer)) {
      setIsComplete(true)
      onComplete()
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="reader-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title">
        <div className="reader-progress"><span style={{ width: `${progress}%` }} /></div>
        <div className="reader-toolbar">
          <span className="eyebrow">{t(locale, 'reader')} · Class {lesson.grade}</span>
          <button className="icon-button" onClick={onClose} aria-label={t(locale, 'close')}>✕</button>
        </div>
        <div className="reader-scroll" onScroll={(event) => {
          const element = event.currentTarget
          const remaining = element.scrollHeight - element.clientHeight
          setProgress(remaining > 0 ? Math.round((element.scrollTop / remaining) * 100) : 100)
        }}>
          <div className="reader-article">
            <div className="lesson-hero-emoji">{lesson.emoji}</div>
            <h2 id="reader-title">{lesson.title[locale]}</h2>
            <p className="reader-summary">{lesson.summary[locale]}</p>
            <div className="reader-actions">
              <button className="button button-soft" onClick={() => speak(`${lesson.title[locale]}. ${lesson.body[locale]}`, locale)} disabled={!('speechSynthesis' in window)}>{t(locale, 'listen')}</button>
              <button className={`button ${isSaved ? 'button-success' : 'button-soft'}`} onClick={onSave}>{isSaved ? `✓ ${t(locale, 'savedOffline')}` : `⬇ ${t(locale, 'saveOffline')}`}</button>
            </div>
            <div className="font-controls"><span>{t(locale, 'fontSize')}</span>{sizes.map((_, index) => <button key={index} className={fontSize === index ? 'selected' : ''} onClick={() => setFontSize(index)}>A{index > 0 ? '+'.repeat(index) : ''}</button>)}</div>
            <p className="lesson-body" style={{ fontSize: sizes[fontSize] }}>{lesson.body[locale]}</p>
            <section className="quiz-section">
              <h3>✨ {t(locale, 'quiz')}</h3>
              {lesson.questions.map((question, questionIndex) => (
                <fieldset className="quiz-question" key={`${lesson.id}-${questionIndex}`}>
                  <legend>{questionIndex + 1}. {question.prompt[locale]}</legend>
                  <div className="quiz-options">
                    {question.options[locale].map((option, index) => {
                      const answeredCorrectly = answers[questionIndex] === question.answer
                      const correct = index === question.answer
                      const selected = answers[questionIndex] === index
                      return <button key={option} disabled={answeredCorrectly} className={`${selected ? (correct ? 'answer-correct' : 'answer-wrong') : ''} ${answers[questionIndex] !== undefined && correct ? 'answer-correct' : ''}`} onClick={() => answerQuestion(questionIndex, index)}>{option}</button>
                    })}
                  </div>
                  {answers[questionIndex] !== undefined && <p className={answers[questionIndex] === question.answer ? 'feedback-good' : 'feedback-bad'}>{answers[questionIndex] === question.answer ? '⭐ ' + t(locale, 'correct') : t(locale, 'tryAgain')}</p>}
                </fieldset>
              ))}
              {isComplete && <p className="feedback-good">{t(locale, 'lessonComplete')}</p>}
            </section>
            <button className="button button-primary download-button" onClick={() => downloadSheet(lesson, locale)}>⬇ {t(locale, 'download')}</button>
          </div>
        </div>
      </section>
    </div>
  )
}
