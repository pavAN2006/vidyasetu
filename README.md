# VidyaSetu

**A multilingual digital library and interactive learning platform for primary government schools (Classes 1–5) in English (`EN`), Kannada (`ಕ`), and Hindi (`हि`).**

[![React](https://img.shields.io/badge/React-19.0.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-24%2B%20(%60node%3Asqlite%60)-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-003B57?logo=sqlite&logoColor=white)](https://nodejs.org/api/sqlite.html)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669.svg)](./LICENSE)

[Overview](#overview--key-features) · [Features](#overview--key-features) · [Tech Stack](#tech-stack) · [Roles & Workflow](#user-roles--workflow) · [Getting Started](#getting-started) · [API](#core-api-endpoints) · [Project Structure](#project-structure)

---

## Preview

| Student Home Dashboard | Digital Library & Genre Shelves |
| :---: | :---: |
| ![Student Home Dashboard](./docs/screenshots/home.png) | ![Digital Library](./docs/screenshots/library.png) |
| *Welcome banner, Continue Reading, Recommended picks & Newly Added teacher PDFs* | *40+ full-length books across 4 genres, Class 1–5 filters & live API search* |

| Paginated In-App Book Reader | Teacher Upload Studio & Q&A |
| :---: | :---: |
| ![Book Reader](./docs/screenshots/reader.png) | ![Teacher Dashboard](./docs/screenshots/teacher-dashboard.png) |
| *Distraction-free warm-paper canvas (`Page X of Y`), audio & tap-word glossary* | *3-step PDF uploader (`<= 5 MB`), AI drafting tools & live student Q&A replies* |

> Drop PNG captures into [`./docs/screenshots/`](./docs/screenshots/) using the filenames above (`home.png`, `library.png`, `reader.png`, `teacher-dashboard.png`) to populate the gallery.

---

## Overview & Key Features

Primary school students in regional-medium schools often lack accessible, age-appropriate digital books and interactive practice tools in their mother tongue. **VidyaSetu** pairs a clean **React 19** frontend (`frontend/`) with a lightweight **Express + SQLite** backend (`backend/`), delivering full-length storybooks, in-app PDF & Gutenberg readers, quizzes, and a 4-role school moderation workflow with zero paid database dependencies.

* **Digital Library & In-App Book Reader**
  * **40 pre-seeded full-length books** (`0` micro-lessons or quizzes mixed in): **18** regional multi-page storybooks (`6` multi-paragraph pages each in `EN`, `ಕನ್ನಡ`, `हिन्दी`), **4** curated open-access books (`6` pages each from **StoryWeaver**, **NCERT**, **ePathshala**, **KTBS**), **15** public-domain **Project Gutenberg** classics (e.g., *The Wind in the Willows*, *The Jungle Book*, *Alice's Adventures in Wonderland*, *Aesop's Fables*), and **3** illustrated **Internet Archive** scanned editions.
  * **Distraction-free `BookReader`:** Warm paper canvas (`#FFFDF7` light / `#1A1F2B` dark), `← Previous Page` / `Page X of Y` / `Next Page →` + arrow-key navigation, `A / A+ / A++` font scaling, Web Speech narration (`en-IN`, `kn-IN`, `hi-IN`), **Tap-Any-Word Glossary**, `Bookmark`, and printable **QR Noticeboard Cards** (`/l/:slug`).
  * **In-App PDF & Archive Viewers:** Teacher-uploaded `.pdf` files render in a full-height `h-[80dvh]` iframe viewer (`PdfViewerModal`) with `Download PDF`; Open Library / Internet Archive books with `iaId` render inline via `archive.org/embed/<iaId>` (`ArchiveReaderModal`).
* **Quizzes & Games (`Play & Learn`)**
  * **15 standalone quizzes** (3 per Class `1–5` across Math, EVS, English, Kannada, Hindi — 4 questions each with 2-miss Socratic hints and `+1 star` rewards).
  * **3 interactive games:** **Tap-to-Match** (6 themed decks: *Fruits*, *Animals*, *Shapes*, *Science*, *Space*, *School* with bilingual `ಕನ್ನಡ` / `हिन्दी` toggle), **Visual Math Lab** (5 progressive levels), and **Word Scramble & Riddles** (5 spelling rounds).
* **Multilingual (`EN | ಕ | हि`), Dual Themes & Responsive UI**
  * Full UI translation across English, Kannada (`Noto Sans Kannada`), and Hindi (`Noto Sans Devanagari`) with `Nunito` rounded typography.
  * One-tap **Light Mode** (`#FAF9F5`) and **Dark Mode** (`#141923`).
  * Mobile-first RWD from `360px` Android phones (fixed `h-16` bottom nav, `.no-scrollbar` filter strips, slide-up Book Detail sheet) to `1440px` desktops (3-column layout).
* **4-Role Governance, Direct SQLite Persistence & AI Assistance**
  * Real-time REST persistence in `backend/data/vidyasetu.db` for **Bookmarks**, **Q&A**, **Quiz/Game Progress**, **Teacher PDF Uploads** (`backend/uploads/`), and **School Admin Moderation**.
  * Server-side **`POST /api/ai`** proxy using `@google/genai` (`gemini-2.5-flash` with SQLite `ai_cache` and deterministic local fallback) powering glossary definitions, Socratic hints, lesson drafting, translation, textbook photo scanning, Q&A doubt clustering, admin review checks, and 7-day cluster action plans.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend (`frontend/`)** | React `19.0.1`, TypeScript `7.0.2`, Vite `8.3.0`, Tailwind CSS `4.3.3`, Lucide React, `vite-plugin-pwa`, Web Speech API, Google Fonts (`Nunito`, `Noto Sans Kannada`, `Noto Sans Devanagari`) |
| **Backend (`backend/`)** | Node.js (v24+), Express `4.21.2`, Multer `2.5.0` (`diskStorage`, `<= 5 MB` PDF validation), `tsx`, `dotenv`, PBKDF2 password hashing + `HttpOnly` JWT cookies |
| **Database & Storage** | Built-in `node:sqlite` (`DatabaseSync`) at `backend/data/vidyasetu.db` + local PDF file store at `backend/uploads/` |
| **External APIs / AI** | **Google Gemini** via `@google/genai` (`gemini-2.5-flash`), **Project Gutenberg / Gutendex** (proxied & cached in `book_text_cache`), **Open Library / Internet Archive** (inline embed & cover lookup) |

---

## User Roles & Workflow

| Role | Capabilities |
| --- | --- |
| **Student** | Browse `Home` & `Library` (`40+` books + live web search), read inside the paginated `BookReader` / `PdfViewerModal` / `ArchiveReaderModal`, complete `15` quizzes & `3` games, manage **My Bookmarks** (`GET/POST/DELETE /api/bookmarks`), and post doubts in **Ask Teacher** (`POST /api/qa`). |
| **Teacher** | Upload `.pdf` books (`<= 5 MB`, saved via `multer.diskStorage` to `backend/uploads/` and inserted into SQLite `lessons` with `status = 'pending_review'`), use AI drafting/translation/photo-scan tools, cluster student doubts, and send replies (`POST /api/qa/:id/reply`). |
| **School Admin** | Inspect pending uploads & server PDFs (`GET /api/admin/uploads`), preview PDFs inline, run AI Review (grade fit, safety, duplicate check), toggle **Teacher Pick**, and **Approve / Reject** (`PATCH /api/admin/uploads/:id`) — approving sets `status = 'published'` so the PDF appears immediately in the Student Library under its chosen Class & Category. |
| **Education Officer** | View cluster KPIs, Class 1–5 completion bars, `EN / ಕ / हि` usage shares, live SQLite counts from `GET /api/officer/metrics`, and generate a **7-Day Cluster Action Plan**. |

```text
Teacher PDF Upload (POST /api/uploads)
        │  saves file -> backend/uploads/
        │  inserts row -> SQLite lessons (status = 'pending_review')
        ▼
School Admin Review (GET /api/admin/uploads -> Preview PDF -> PATCH /api/admin/uploads/:id)
        │  updates row -> SQLite lessons (status = 'published')
        ▼
Live Student Library (GET /api/library -> PdfViewerModal via GET /api/uploads/files/:filename)
```

---

## Getting Started

### Prerequisites
* **Node.js** v24+ (required for built-in `node:sqlite`)
* **npm**

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/pavAN2006/vidyasetu.git
cd vidyasetu

# 2. Install dependencies
npm install
# (If npm reports an esbuild peer mismatch, use: npm install --legacy-peer-deps)

# 3. Create optional environment file (only needed for live Cloud Gemini AI)
cp .env.example .env

# 4. Start BOTH Express backend (port 3001) and Vite frontend (port 5173) together
npm run dev
```

* Frontend dev server: `http://localhost:5173` (proxies `/api/*` → `http://localhost:3001` via `frontend/vite.config.ts`)
* Backend API server: `http://localhost:3001`

### Available Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts both backend (`3001`) and Vite frontend (`5173`) concurrently via `scripts/dev.mjs` |
| `npm run dev:frontend` | Starts Vite frontend only on port `5173` |
| `npm run server` | Starts Express + SQLite backend only (`backend/index.ts`) on port `3001` |
| `npm run build` | Builds production frontend bundle into `frontend/dist/` |
| `npm run preview` | Previews the production frontend build |
| `npm run start` | Serves production frontend preview on `0.0.0.0:3000` |
| `npm run lint` | Runs `tsc --noEmit` on both `frontend/tsconfig.json` and `backend/tsconfig.json` |

### Environment Variables

Matches [`.env.example`](./.env.example) plus optional runtime overrides read by `backend/`:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Optional | *(unset)* | API key used server-side by `@google/genai` in `backend/routes/ai.ts`. When unset, `/api/ai` returns `503` and the frontend uses its deterministic local fallback. |
| `APP_URL` | Optional | *(unset)* | Deployed application URL placeholder from `.env.example`. |
| `PORT` | Optional | `3001` | Express backend listening port (`backend/index.ts`). |
| `GEMINI_MODEL` | Optional | `gemini-2.5-flash` | Gemini model override in `backend/routes/ai.ts`. |
| `VIDYASETU_DB_PATH` | Optional | `backend/data/vidyasetu.db` | Custom SQLite database file path (`backend/db.ts`). |
| `DEMO_SEED_PASSWORD` | Optional | `vidyasetu-demo` | Seeded password for the 4 demo auth accounts on fresh DB creation (`backend/db.ts`). |

---

## Core API Endpoints

All endpoints are mounted under `/api` in [`backend/index.ts`](./backend/index.ts) and [`backend/routes/`](./backend/routes/).

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check (`{ ok, service, time }`) |
| `POST` | `/api/auth/login` | Authenticate demo user and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/logout` | Clear auth cookie |
| `GET` | `/api/auth/me` | Return current authenticated user (`requireAuth`) |
| `GET` | `/api/library` | List published books/PDFs from SQLite (`status = 'published'`; aliased at `GET /api/lessons`) |
| `GET` | `/api/library/read?url=...` | SSRF-whitelisted Project Gutenberg text proxy with mirror fallbacks, boilerplate stripping, ~1,500-char pagination & SQLite `book_text_cache` |
| `POST` | `/api/uploads` | Upload teacher `.pdf` (`multipart/form-data`, `<= 5 MB`) to `backend/uploads/` or JSON draft into SQLite (`status = 'pending_review'`) |
| `GET` | `/api/uploads/files/:filename` | Stream saved PDF inline (`Content-Type: application/pdf`, path-traversal-safe) |
| `GET` | `/api/admin/uploads` | List pending teacher uploads (`status = 'pending_review'`) |
| `PATCH` | `/api/admin/uploads/:id` | Approve (`published`) or reject (`rejected`) an upload and toggle `is_teacher_pick` |
| `GET` | `/api/bookmarks` | List all saved reading-list bookmarks from SQLite |
| `POST` | `/api/bookmarks` | Add or update a bookmark (`{ bookId, title }`) |
| `DELETE` | `/api/bookmarks/:bookId` | Remove a bookmark by `bookId` |
| `GET` | `/api/qa` | List all classroom Q&A questions from SQLite |
| `POST` | `/api/qa` | Create a new student doubt (`status = 'waiting'`) |
| `POST` | `/api/qa/:id/reply` | Save teacher reply and mark question `answered` |
| `POST` | `/api/progress` | Record quiz/game completion and stars in `activity_progress` |
| `GET` | `/api/officer/metrics` | Aggregate published count, completions, stars, and grade/language breakdowns |
| `GET` | `/api/officer/summary` | Auth-protected summary counts (`requireRole('officer')`) |
| `GET` | `/api/admin/queue` | Auth-protected legacy uploads table queue (`requireRole('admin', 'officer')`) |
| `POST` | `/api/ai` | Server-side `@google/genai` proxy with SHA-256 SQLite `ai_cache` |

---

## Project Structure

```text
vidyasetu/
├── backend/                     # Node.js + Express + node:sqlite API server
│   ├── index.ts                 # App entry point, IPv4-first DNS, auth & route mounting
│   ├── db.ts                    # SQLite schema & auto-seeding (users, lessons, bookmarks, Q&A, caches)
│   ├── auth.ts                  # PBKDF2 hashing & HttpOnly JWT helpers
│   ├── tsconfig.json            # Backend TypeScript config
│   ├── routes/
│   │   ├── ai.ts                # /api/ai Gemini proxy & ai_cache
│   │   ├── library.ts           # /api/library/read Gutenberg proxy, mirrors & pagination
│   │   └── uploads.ts           # Bookmarks, PDF uploads/streaming, moderation, Q&A, progress & metrics
│   ├── uploads/                 # Runtime directory for teacher-uploaded PDFs (gitignored)
│   └── data/                    # Runtime directory for vidyasetu.db SQLite file (gitignored)
├── frontend/                    # React 19 + Vite 8 + Tailwind CSS v4 client
│   ├── index.html               # App shell & Google Fonts (Nunito, Noto Sans Kannada & Devanagari)
│   ├── vite.config.ts           # Vite build, Tailwind v4, PWA manifest & /api -> :3001 proxy
│   ├── tsconfig.json            # Frontend TypeScript config
│   ├── public/                  # Static app icons
│   └── src/
│       ├── App.tsx              # 4-role router, BookReader/PDF/Archive/QR modals & state wiring
│       ├── types.ts             # Shared TypeScript interfaces
│       ├── store/               # VidyaSetuContext (REST API state) & adaptive mastery engine
│       ├── data/                # 18 6-page regional books, 15 Gutenberg classics, 4 portal books, 15 quizzes
│       ├── i18n/translations.ts # Full EN / ಕನ್ನಡ / हिन्दी dictionary
│       ├── lib/                 # aiRouter, libraryApi, speech (Web Speech API) & qrCode helpers
│       └── components/          # AppShell, StudentHomeDashboard, KidDiscoveryStage, BookReader,
│                                # PdfViewerModal, ArchiveReaderModal, ActivitiesView, QuizzesPanel,
│                                # WordScrambleGame, BookmarksView, ClassroomQaView,
│                                # TeacherWorkspaceView, SchoolAdminView, EducationOfficerView, QrNoticeboardView
├── scripts/
│   └── dev.mjs                  # Launches backend (:3001) and Vite frontend (:5173) together
├── docs/
│   └── screenshots/             # Folder ready for README preview screenshots
├── .env.example                 # Placeholder environment variables
├── DESIGN_SPEC.md               # UI/UX design reference
├── LICENSE                      # MIT License
└── package.json                 # Root scripts & dependencies
```

---

## Deployment (Full-Stack: Vercel + Render)

* **Frontend (`vercel.json`):** Pre-configured for **Vercel** (`Build Command`: `npm run build`, `Output Directory`: `frontend/dist`, `Install Command`: `npm install --legacy-peer-deps`, SPA fallback for `/l/:slug`, and `/api/:path*` rewrite to the Render backend).
* **Backend (`render.yaml`):** Pre-configured **Render Blueprint** (`vidyasetu-api`, Node `24`, `startCommand: npm run server`, health check `/api/health`). If Render assigns a different subdomain than `vidyasetu-api.onrender.com`, update `destination` in [`vercel.json`](./vercel.json).

---

## License & Authors

* **License:** Released under the [MIT License](./LICENSE).
* **Author:** Pavan AV ([github.com/pavAN2006/vidyasetu](https://github.com/pavAN2006/vidyasetu))
