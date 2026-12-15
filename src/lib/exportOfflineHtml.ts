import { LessonItem } from '../types.ts';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function downloadOfflineLessonHtml(lesson: LessonItem): number {
  const visualBlocks = (lesson.visualItems || [{ label: '1' }, { label: '2' }, { label: '3' }])
    .map(
      (item) =>
        `<div class="tile"><div class="num">${escapeHtml(item.label)}</div>${
          item.subLabel ? `<div class="sub">${escapeHtml(item.subLabel)}</div>` : ''
        }</div>`
    )
    .join('');

  const quizHtml = lesson.quiz
    .map(
      (q, i) =>
        `<div class="q"><strong>${i + 1}. ${escapeHtml(q.prompt)}</strong><p>Options: ${q.options
          .map(escapeHtml)
          .join(' · ')}</p><p class="ans">Answer: ${escapeHtml(q.correctAnswer)}</p></div>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${lesson.language}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(lesson.title)} – VidyaSetu Offline</title>
<style>
body{font-family:'Noto Sans','Noto Sans Kannada','Noto Sans Devanagari',sans-serif;line-height:1.6;margin:0;padding:20px;background:#F8FAFC;color:#0F172A}
.card{max-width:680px;margin:0 auto;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:24px}
.meta{font-size:12px;font-weight:700;color:#064E3B;text-transform:uppercase;letter-spacing:.05em}
h1{margin:8px 0 4px;font-size:24px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0}
.tile{background:#FEF3C7;border:1px solid #FDE68A;border-radius:12px;padding:16px;text-align:center}
.num{font-size:20px;font-weight:800}
.sub{font-size:12px;color:#92400E}
.q{border-top:1px solid #E2E8F0;padding-top:12px;margin-top:12px}
.ans{color:#064E3B;font-weight:700}
</style>
</head>
<body>
<div class="card">
<div class="meta">VidyaSetu · ${escapeHtml(lesson.grade)} · ${escapeHtml(lesson.subject)}</div>
<h1>${escapeHtml(lesson.title)}</h1>
<p>${escapeHtml(lesson.objective)}</p>
<h2>${escapeHtml(lesson.sectionHeading)}</h2>
<p>${escapeHtml(lesson.bodyText)}</p>
<div class="grid">${visualBlocks}</div>
<p><strong>${escapeHtml(lesson.summaryText)}</strong></p>
<h3>Self-Check Quiz</h3>
${quizHtml}
</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const sizeKb = Math.max(1, Math.round((blob.size / 1024) * 10) / 10);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${lesson.slug}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return sizeKb;
}
