# VidyaSetu

VidyaSetu is an offline-first, child-friendly learning platform for rural primary government schools. It offers short lessons and hands-on practice for Classes 1–5 in English, Kannada and Hindi.

## Features

- **Three regional languages:** Switch the interface between English, ಕನ್ನಡ and हिन्दी. Lessons are tagged by language and can be filtered.
- **Student learning:** Browse color-coded classes and Mathematics, EVS, English, Kannada and Hindi lessons. Read, listen with browser speech synthesis, adjust text size, answer a three-question self-check, and earn stars in the matching game and visual math lab.
- **Offline learning:** The app shell is cached by a service worker after the first visit. Saved lessons, stars, class, language, role, theme and resource moderation data persist in browser storage. Teacher files are kept in IndexedDB on the same device.
- **Shareable resources:** Teachers can add resource details and a file (under 5 MB) in a three-step upload flow. School admins can download uploads for review, approve or reject them, mark teacher picks, and inspect class-specific lesson completion. Education Officers publish their uploads immediately and can view the district snapshot.
- **Offline Vault and sharing:** Download a standalone HTML activity sheet and create a printable QR noticeboard card that links directly to the selected lesson.
- **Accessible, responsive interface:** Classroom light and low-power dark modes, large controls, keyboard-operable buttons and layouts for screens from 360 px wide.

## Tech stack

- React 19, TypeScript, Vite and Tailwind CSS
- Browser `localStorage` for lightweight application state
- IndexedDB for teacher-uploaded files
- Web Speech API for lesson read-aloud and a service worker for caching the app shell
- Inline SVG for charts and lightweight icons; no external backend is required

## Run locally

Requires Node.js 20.19+ (or 22.12+) and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

For LAN sharing, start Vite with `npm run dev -- --host 0.0.0.0` and open the printed network URL on devices connected to the same network. After the first successful load, the app shell is available offline on that browser. Browser storage is device-local; this demo does not synchronize data between devices.

## Project layout

```text
src/
  components/  Reusable navigation, lesson, activity, upload and dashboard UI
  data/        Seed lessons and local file persistence
  hooks/       Browser persistence hooks
  i18n/        Localized interface dictionaries
  types/       Shared platform types
  App.tsx      Application views and state
public/
  sw.js        Offline app-shell cache
  manifest.webmanifest
```

Use the persistent role switcher in the top bar to explore the student, verified teacher, school admin and Education Officer demo views.
