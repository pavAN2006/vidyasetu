# VidyaSetu

VidyaSetu is an offline-first learning app for primary government schools (Classes 1–5). It is designed for shared Android devices, low-bandwidth connections, and classroom use.

## Features

- React 19, TypeScript, and Vite application with English, Kannada, and Hindi UI/content.
- Five-grade, five-subject sample library, searchable and filterable by grade, subject, language, and size.
- Lesson reader with regional speech synthesis, font sizing, self-check quizzes, saved progress, printable HTML sheets, and QR classroom cards.
- Tap-to-match and visual math activities with star rewards and class progress analytics.
- Persistent offline vault, teacher uploads, school-admin review queue, teacher picks, teacher verification, and district officer overview.
- Classroom Q&A with offline question queuing and teacher replies.
- Role, theme, language, and learning data persist locally in `localStorage`; uploaded attachments are stored in IndexedDB.

## Requirements

- Node.js compatible with the versions in `package.json`
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (the development server uses port 3000 when available).

## Validate and build

```bash
npm run lint
npm run build
```

`npm run lint` runs the TypeScript compiler without emitting files. `npm run build` creates the Vite production bundle and service worker in `dist/`.

## Deploy to Vercel

Import this repository into Vercel with the Vite preset. Use `npm run build` as the build command and `dist` as the output directory. Vercel serves the Vite app and routes `/api/*` requests through the Express handler in `api/[...path].ts`.

Set `GEMINI_API_KEY` in Vercel to enable Gemini-powered features. For persistent server-side data, configure `SQL_HOST`, `SQL_USER`, `SQL_PASSWORD`, and `SQL_DB_NAME`; without these, the app uses demo data stored only in the running function instance.

## Demo state

Use the role switcher to try the Student, Verified Teacher, School Admin, and Education Officer views. Select **Reset Demo Data** in the footer to restore the initial curriculum and clear locally stored progress, uploads, and questions. No database or external account is required for the local demo.
