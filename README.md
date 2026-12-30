# VidyaSetu

**VidyaSetu** is a child-centered digital learning platform and multi-source community library designed for **rural primary government schools (Classes 1–5)** with full regional localization in **English (`EN`)**, **Kannada (`ಕ`)**, and **Hindi (`हि`)**.

The workspace is cleanly segregated into a React 19 + TypeScript + Vite **`frontend/`** and a Node.js + Express + `node:sqlite` **`backend/`** with direct, real-time REST + SQLite persistence (`backend/data/vidyasetu.db`).

---

## Key Features

### 1. Kid-Centered Student Experience (5 Clean Tabs)
* **`Home` Dashboard:** Welcome banner with Setu the Owl mascot, live Star & Streak counters, `Continue Reading`, **Recommended For You** powered by the adaptive mastery engine (`vidyasetu_mastery_v1`), **Newly Added by Teachers** strip (live-updated from approved teacher uploads/PDFs), and quick jumps to Library, Quizzes, and Games.
* **`Library` (Real Multi-Page Books & PDFs Only):**
  * **40+ pre-seeded full-length books** across **Classes 1–5**, **English / Kannada / Hindi**, and 4 color-coded genres (*Magical Stories & Fun*, *Curious World & Science*, *Playful Math & Puzzles*, *Little Heroes & Inspiration*):
    * **18 Regional Multi-Page Storybooks (`6` full multi-paragraph pages each)** in Kannada (`ಕನ್ನಡ`), Hindi (`हिन्दी`), and English + **4 Curated Open-Access Books (`6` pages each)** from **StoryWeaver**, **NCERT**, **ePathshala**, and **KTBS**.
    * **15 Pre-Seeded Project Gutenberg Classics** (*Aesop's Fables*, *The Jungle Book*, *Alice's Adventures in Wonderland*, *The Tale of Peter Rabbit*, *Grimms' Fairy Tales*, *Peter Pan*, *The Secret Garden*, *The Wonderful Wizard of Oz*, *Pinocchio*, *Black Beauty*, *Treasure Island*, *Just So Stories*, *Heidi*, *The Wind in the Willows*, *Through the Looking-Glass*) fetched & paginated (~1,500 chars/page) at ₹0 cost via `GET /api/library/read` and cached in SQLite (`book_text_cache`).
    * **3+ Illustrated Scanned Books** rendered directly inline via **Internet Archive BookReader** (`ArchiveReaderModal`), plus live children-scoped **Open Library** & **Gutendex** search.
  * **Distraction-Free Paginated `BookReader` & In-App `PdfViewerModal`:** Warm paper reading canvas (`#FFFDF7` light / `#1A1F2B` dark, `max-w-3xl`), `← Previous Page` / `Page X of Y` / `Next Page →` + arrow-key navigation, `A / A+ / A++` font sizing, Web Speech `Listen` (`en-IN` / `kn-IN` / `hi-IN`), **Tap-Any-Word Glossary**, `Bookmark`, Printable QR cards (`/l/:slug`), and **zero quiz sidebars inside books**. Teacher-uploaded `.pdf` files open in a full-height `h-[80dvh]` in-app PDF viewer with `Download PDF`.
* **`Play & Learn` (Quizzes & Games):**
  * **Quizzes Sub-Tab (`15` Quizzes):** 3 standalone quizzes per Class (`1–5`) across Math, EVS, English, Kannada, and Hindi (4 questions each with 2-miss Socratic hints, score summary, and `+1 star` rewards persisted via `POST /api/progress`).
  * **Games Sub-Tab (`3` Interactive Games):**
    * **Tap-to-Match:** 6 themed decks (*Fruits*, *Animals*, *Shapes*, *Science*, *Space*, *School*) with bilingual `ಕನ್ನಡ` / `हिन्दी` toggle and speech audio.
    * **Visual Math Lab:** 5 progressive Class 1–5 visual counting, addition, subtraction, and grouping levels with interactive hints.
    * **Word Scramble & Riddles:** 5 kid-friendly spelling riddles with clues.
* **`My Bookmarks` (Reading List):** Saved bookmarks fetched and persisted directly via `GET /api/bookmarks`, `POST /api/bookmarks`, and `DELETE /api/bookmarks/:bookId`.
* **`Ask Teacher` (Classroom Q&A):** Post questions directly via `POST /api/qa` and view teacher replies (`POST /api/qa/:id/reply`).

### 2. Full 4-Role Governance & Real-Time SQLite Persistence
* **`Teacher` Workspace:**
  * **3-Step Lesson & PDF Uploader (`<= 5 MB`):** Supports real PDF uploads via `FormData` (`POST /api/uploads` → `multer.diskStorage` → `backend/uploads/` + SQLite `lessons` table), plus `Draft Lesson with AI`, `Translate (EN/KN/HI)`, and `Scan Textbook Photo`.
  * **Live Q&A Replies & Doubt Clustering:** View student doubts, generate AI topic clusters, and send replies (`POST /api/qa/:id/reply`) that immediately appear in Student `Ask Teacher`.
* **`School Admin` Moderation Queue:**
  * Inspects pending uploads and live server PDFs (`GET /api/admin/uploads`) with **`Preview PDF`**, inline **AI Review**, **`Teacher Pick`** toggle, and **`Approve` / `Reject`** (`PATCH /api/admin/uploads/:id`), immediately publishing approved books into `GET /api/library`.
* **`Education Officer` Cluster View:** Displays KPIs, Class 1–5 completion bars, `EN / ಕ / हि` usage shares, live SQLite metrics (`GET /api/officer/metrics` from `activity_progress`), and a **7-Day Cluster Action Plan**.

### 3. Hybrid AI Router
* **`POST /api/ai`:** Server-side proxy using `@google/genai` (`gemini-2.5-flash` with `GEMINI_API_KEY` read securely on the backend) + SQLite `ai_cache` and deterministic local fallback.

---

## Tech Stack & Responsive Design

* **Frontend (`frontend/`):** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, `Nunito` + `Noto Sans Kannada` + `Noto Sans Devanagari`.
* **Mobile-First RWD (`360px` to `1440px`):**
  * Zero horizontal overflow (`overflow-x-hidden`, `min-w-0`, `break-words`, horizontally scrollable `.no-scrollbar` filter/role strips).
  * **Mobile (`< 768px`):** Fixed `h-16` bottom navigation bar (`Home`, `Library`, `Play`, `Bookmarks`, `Q&A`) with `pb-20 md:pb-6` content clearance, slide-up `< 1024px` Book Detail sheet, and `h-[80dvh]` dynamic viewport height PDF & Internet Archive modals.
  * **Tablet & Desktop (`md:` / `lg:`+):** Restores the 3-column layout (`w-56` Left Sidebar + `flex-1 min-w-0` Center Stage + `w-80` Right Book Preview Panel) and `min-h-[44px]`/`48px` touch targets across all Student & Staff dashboards.
* **Backend (`backend/`):** Node.js (v24 built-in `node:sqlite`), Express 4, Multer (`diskStorage` for PDFs), `@google/genai`, PBKDF2 auth & `HttpOnly` JWT cookies.

---

## Run Locally

### 1. Install Dependencies
```bash
npm install
```
*(If Vite optional `esbuild` peer versions conflict on older npm setups, use `npm install --legacy-peer-deps`.)*

### 2. Optional Environment Variables (`.env`)
Copy `.env.example` to `.env` if you want to enable live Cloud Gemini AI and custom auth secrets:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

### 3. Start Backend & Frontend (Single Command)
Run both the Express + SQLite API server (port `3001`) and Vite dev server (`http://localhost:5173`, with `/api` proxied to `3001`) concurrently:

```bash
npm run dev
```

### Available Scripts
```bash
npm run dev            # Start BOTH backend (3001) and Vite frontend (5173) concurrently via scripts/dev.mjs
npm run dev:frontend   # Start Vite frontend dev server only on port 5173
npm run server         # Start Express + SQLite API server only (backend/index.ts) on port 3001
npm run build          # Build production frontend bundle into frontend/dist/
npm run preview        # Preview production frontend build
npm run start          # Preview production frontend build on 0.0.0.0:3000
npm run lint:frontend  # Run TypeScript check on frontend/tsconfig.json
npm run lint:backend   # Run TypeScript check on backend/tsconfig.json
npm run lint           # Run both frontend and backend TypeScript checks
```

---

## Project Structure

```text
backend/
  index.ts                   Express entry point, auth routes, /api mounting
  db.ts                      node:sqlite setup, schema (users, lessons, bookmarks, activity_progress, questions, ai_cache, book_text_cache)
  auth.ts                    PBKDF2 password hashing & HttpOnly JWT middleware
  tsconfig.json              Backend TypeScript configuration
  routes/
    ai.ts                    Server-side @google/genai proxy & SQLite ai_cache
    library.ts               SSRF-whitelisted Gutenberg text reader proxy & cache
    uploads.ts               Bookmarks, Q&A, Progress, Officer Metrics, Multer PDF upload & Admin moderation
  uploads/                   Saved teacher PDFs (auto-created at runtime)
  data/                      vidyasetu.db SQLite database (auto-created at runtime)

frontend/
  index.html                 Google Fonts (Nunito, Noto Sans Kannada, Noto Sans Devanagari)
  vite.config.ts             Vite + Tailwind v4 + /api proxy config
  tsconfig.json              Frontend TypeScript configuration
  public/                    Static app icons
  src/
    App.tsx                  Top-level 4-role router, modals (BookReader, Archive, PDF, QR), and state wiring
    main.tsx                 React 19 entry point
    types.ts                 Shared TypeScript interfaces
    store/
      VidyaSetuContext.tsx   Reactive store backed by direct SQLite REST APIs
      mastery.ts             Per-topic adaptive mastery & recommendation engine
    data/
      curriculum.ts          Base Classes 1–5 data, Q&A, pending uploads, cluster analytics
      kidsBooks.ts           18 full 6-page regional storybooks (EN / ಕ / हि) across 4 genres
      gutenbergClassics.ts   15 Project Gutenberg children's classics + 3 Internet Archive illustrated books
      libraryCatalog.ts      Curated 6-page StoryWeaver / NCERT / ePathshala / KTBS books & adapters
      quizzes.ts             15 standalone Class 1–5 quizzes with Socratic hints
    i18n/
      translations.ts        Full EN / ಕನ್ನಡ / हिन्दी translation dictionary
    lib/
      aiRouter.ts            Hybrid AI client router
      libraryApi.ts          Children-scoped Open Library & Gutendex search + fast cache
      qrCode.ts              Lightweight inline SVG QR matrix generator
      speech.ts              Web Speech API narration helper (en-IN / kn-IN / hi-IN)
    components/
      AppShell.tsx           Responsive 3-column shell, sidebar/bottom nav, theme & language switchers
      StudentHomeDashboard.tsx  Student Home tab (hero, recommended, newly added teacher uploads)
      KidDiscoveryStage.tsx  Student Library tab (books-only catalog, genre shelves, live API search)
      StoryPreviewPanel.tsx  Desktop preview panel / mobile sheet for books & PDFs
      BookReader.tsx         Distraction-free paginated Book Reader (warm paper canvas, zero quiz sidebar)
      PdfViewerModal.tsx     In-app PDF iframe viewer + download fallback
      ArchiveReaderModal.tsx Embedded Internet Archive BookReader modal
      ActivitiesView.tsx     Play & Learn hub (Quizzes & Games sub-tabs, Tap-to-Match, Visual Math Lab)
      QuizzesPanel.tsx       Interactive 15-quiz runner with grade filter & Socratic hints
      WordScrambleGame.tsx   5-round spelling riddle game
      BookmarksView.tsx      My Bookmarks reading list synced with SQLite
      ClassroomQaView.tsx    Student Ask Teacher Q&A view
      TeacherWorkspaceView.tsx  3-step PDF/lesson uploader, AI helpers, and live Q&A reply list
      SchoolAdminView.tsx    Moderation queue with Preview PDF, AI Review, Teacher Pick, Approve/Reject
      EducationOfficerView.tsx  Cluster KPIs, charts, live SQLite metrics & 7-day AI action plan
      QrNoticeboardView.tsx  Printable classroom noticeboard QR card

DESIGN_SPEC.md               UI/UX design reference
package.json                 Workspace scripts and dependencies
```
