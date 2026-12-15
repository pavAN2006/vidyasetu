import { useState } from 'react'
import type { Locale } from '../types'
import { t } from '../i18n/dictionary'

interface Props { locale: Locale; onStar: () => void }

const pairs = [
  { emoji: '🍎', en: 'apple', kn: 'ಸೇಬು', hi: 'सेब' },
  { emoji: '🍃', en: 'leaf', kn: 'ಎಲೆ', hi: 'पत्ता' },
  { emoji: '☀️', en: 'sun', kn: 'ಸೂರ್ಯ', hi: 'सूरज' },
]

export default function ActivityPanel({ locale, onStar }: Props) {
  const [mode, setMode] = useState<'picture' | 'regional'>('picture')
  const [pairIndex, setPairIndex] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [mathAnswer, setMathAnswer] = useState<number | null>(null)
  const pair = pairs[pairIndex]
  const regionalLocale = locale === 'hi' ? 'hi' : 'kn'
  const words = pairs.map((item) => mode === 'picture' ? item[locale] : item.en).sort()
  const correctWord = mode === 'picture' ? pair[locale] : pair.en

  function chooseWord(word: string) {
    if (answer === correctWord) return
    setAnswer(word)
    if (word === correctWord) onStar()
  }

  function nextPair() {
    setPairIndex((pairIndex + 1) % pairs.length)
    setAnswer(null)
  }

  return (
    <section className="activity-section" aria-labelledby="activities-title">
      <div className="section-heading">
        <div><p className="eyebrow">🎯 Learn by doing</p><h2 id="activities-title">{t(locale, 'activities')}</h2></div>
      </div>
      <div className="activity-grid">
        <article className="activity-card match-card">
          <div className="activity-title"><span className="activity-icon">🧩</span><div><h3>{t(locale, 'matchGame')}</h3><p>Picture and regional words</p></div></div>
          <div className="segmented-control">
            <button className={mode === 'picture' ? 'selected' : ''} onClick={() => { setMode('picture'); setAnswer(null) }}>{t(locale, 'pictureMode')}</button>
            <button className={mode === 'regional' ? 'selected' : ''} onClick={() => { setMode('regional'); setAnswer(null) }}>{t(locale, 'regionalMode')}</button>
          </div>
          <p className="match-prompt">{mode === 'picture' ? t(locale, 'chooseMatch') : `Match ${pair[regionalLocale]} to English`}</p>
          <div className="match-board">
            <div className="match-source">{mode === 'picture' ? pair.emoji : pair[regionalLocale]}</div>
            <div className="match-options">
              {words.map((word) => <button key={word} disabled={answer === correctWord} onClick={() => chooseWord(word)} className={`match-option ${answer === word ? (word === correctWord ? 'matched-right' : 'matched-wrong') : ''}`}>{word}</button>)}
            </div>
          </div>
          <div className="activity-result" aria-live="polite">
            {answer === correctWord ? <><span className="feedback-good">{t(locale, 'correct')}</span><button className="text-button" onClick={nextPair}>{t(locale, 'next')} →</button></> : answer !== null ? <span className="feedback-bad">{t(locale, 'tryAgain')}</span> : <span>&nbsp;</span>}
          </div>
        </article>
        <article className="activity-card math-card">
          <div className="activity-title"><span className="activity-icon">🧮</span><div><h3>{t(locale, 'mathLab')}</h3><p>3 + 2 = ?</p></div></div>
          <p className="match-prompt">{t(locale, 'countHint')}</p>
          <div className="counting-blocks" aria-label="Five counting blocks">{[1, 2, 3, 4, 5].map((block) => <span key={block} className={`counting-block ${block === 4 ? 'block-blue' : ''}`} aria-hidden="true">●</span>)}</div>
          <div className="math-choices">
            {[4, 5, 6].map((number) => <button key={number} className={`${mathAnswer === number ? (number === 5 ? 'matched-right' : 'matched-wrong') : ''}`} onClick={() => {
              if (mathAnswer === null) {
                setMathAnswer(number)
                if (number === 5) onStar()
              }
            }}>{number}</button>)}
          </div>
          {mathAnswer === 5 && <p className="feedback-good">{t(locale, 'correct')}</p>}
          {mathAnswer !== null && mathAnswer !== 5 && <p className="feedback-bad">{t(locale, 'tryAgain')}</p>}
          <button className="text-button hint-button" onClick={() => setShowHint(!showHint)}>{t(locale, 'hint')}</button>
          {showHint && <p className="hint-copy">Start with 3 blocks, then add 2 more: 3 → 4 → 5.</p>}
          {mathAnswer !== null && <button className="text-button" onClick={() => setMathAnswer(null)}>↻ Try again</button>}
        </article>
      </div>
    </section>
  )
}
