import { formatContentLang, tr } from './i18n.ts';
import { Lang, Lesson } from './types.ts';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildStandaloneActivitySheetHtml(lesson: Lesson, lang: Lang): string {
  const title = escapeHtml(tr(lang, lesson.title));
  const desc = escapeHtml(tr(lang, lesson.description));
  const langTag = escapeHtml(formatContentLang(lang, lesson.language));

  const pagesHtml = lesson.pages
    .map(
      (page, idx) => `
      <div class="card">
        <h3>${idx + 1}. ${escapeHtml(tr(lang, page.heading))}</h3>
        <p>${escapeHtml(tr(lang, page.body))}</p>
        <div class="tip">${escapeHtml(tr(lang, page.highlightTip))}</div>
      </div>`
    )
    .join('');

  const quizHtml = lesson.quiz
    .map(
      (q, qi) => `
      <div class="quiz-box">
        <p><strong>Q${qi + 1}. ${escapeHtml(q.visualEmoji)} ${escapeHtml(tr(lang, q.question))}</strong></p>
        <div class="opts">
          ${q.options[lang]
            .map((opt, oi) => `<span class="opt">${String.fromCharCode(65 + oi)}) ${escapeHtml(opt)}</span>`)
            .join('')}
        </div>
      </div>`
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>VidyaSetu Worksheet - ${title}</title>
<style>
  body{font-family:system-ui,-apple-system,sans-serif;max-width:740px;margin:0 auto;padding:20px;color:#0f172a;background:#fff;line-height:1.5}
  .hdr{border:2px solid #0f766e;border-radius:12px;padding:14px 16px;background:#f0fdfa;margin-bottom:16px}
  .meta{font-size:12px;font-weight:700;color:#0f766e;text-transform:uppercase;letter-spacing:.05em}
  h1{margin:6px 0 4px;font-size:22px;color:#0f172a}
  .card{border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:10px}
  .card h3{margin:0 0 6px;font-size:16px;color:#0f766e}
  .tip{background:#fef3c7;color:#92400e;padding:6px 10px;border-radius:6px;font-size:13px;font-weight:600;margin-top:8px}
  .quiz-box{border:1px dashed #64748b;border-radius:10px;padding:12px;margin:10px 0}
  .opts{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
  .opt{border:1px solid #94a3b8;border-radius:6px;padding:6px 12px;font-size:14px}
  .draw{border:2px dashed #0f766e;border-radius:10px;padding:14px;margin-top:14px}
  .line{border-bottom:1px solid #94a3b8;height:30px}
  .foot{margin-top:18px;font-size:12px;color:#475569;text-align:center}
  @media print{body{padding:0}.no-print{display:none}}
</style>
</head>
<body>
  <div class="hdr">
    <div class="meta">VidyaSetu • Class ${lesson.grade} • ${escapeHtml(lesson.subject)} • ${langTag}</div>
    <h1>${title}</h1>
    <p style="margin:4px 0 0">${desc}</p>
  </div>
  ${pagesHtml}
  <h2 style="font-size:18px;margin:16px 0 6px">Practice & Self-Check</h2>
  ${quizHtml}
  <div class="draw">
    <strong>Student Practice Space (Write, Draw, or Solve)</strong>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
  </div>
  <p class="foot">VidyaSetu Offline Primary Activity Sheet • Works 100% offline • Student Name: ___________________</p>
</body>
</html>`;
}

export function downloadActivitySheet(lesson: Lesson, lang: Lang): number {
  const html = buildStandaloneActivitySheetHtml(lesson, lang);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `vidyasetu-class${lesson.grade}-lesson${lesson.id}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return Math.max(1, Math.round((blob.size / 1024) * 10) / 10);
}
