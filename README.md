# VidyaSetu — Government School Digital Library & Knowledge Community

**VidyaSetu** is a low-bandwidth, mobile-first Digital Library and Knowledge-Sharing Platform engineered for public education systems (Classes 6–10). It runs smoothly on 2GB-RAM Android phones over 2G/3G networks, supports **English, Hindi (हिन्दी), and Urdu (اردو — RTL)**, and provides offline resource caching via a Progressive Web App (PWA) service worker + local vault.

---

## 1. Core Features & Role-Based Capabilities

| Role | Capabilities |
| :--- | :--- |
| **Student** | Browse & search resources by Class/Subject/Language/Type, read in-browser with font scaling (`A / A+ / A++`), download printable study sheets, bookmark & save lessons for offline reading, ask/upvote doubts in the Q&A forum. |
| **Teacher** | All Student capabilities + **3-Step Resource Upload Flow** (with file validation $\le 5\text{ MB}$ & auto SVG thumbnail), create curated Study Collections, post **Teacher Best Practices** with attachments, answer student doubts, and earn the **Verified Teacher** badge. |
| **School Admin (Principal)** | Manage their school's teachers & students, verify teacher accounts, review pending uploads from their school, and monitor school usage. |
| **Super Admin (District Education Officer)** | Approve/reject content across all schools with reviewer comments, award Teacher Picks, resolve moderation reports, inspect audit logs, and view cross-school analytics by class, subject, and language. |

---

## 2. Tech Stack & Database Architecture

- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons
- **PWA & Offline Engine**: `vite-plugin-pwa` + Workbox (`NetworkFirst` API cache + offline `localStorage` resource vault)
- **Backend**: Express + TypeScript (`server.ts`) with rate limiting and file extension/size scanning
- **Database & Auth**: Google Cloud SQL for PostgreSQL + Drizzle ORM (`src/db/schema.ts`) + Firebase Authentication (Google OAuth + School Account / Phone OTP switcher)
- **SQL & RLS Reference**: Full DDL and Row-Level Security policies per role exported in `supabase_schema_and_rls.sql`

---

## 3. Environment Variables & Setup Instructions

### Environment Variables (`.env` / Runtime)
- `SQL_HOST`: Unix socket or host path for Cloud SQL PostgreSQL
- `SQL_DB_NAME`: Database name
- `SQL_USER` / `SQL_PASSWORD`: Runtime application database credentials
- `SQL_ADMIN_USER` / `SQL_ADMIN_PASSWORD`: Admin credentials used by `drizzle-kit` for schema migrations

### Local Development & Build Commands
```bash
# Install dependencies
npm install

# Start full-stack Express + Vite development server on port 3000
npm run dev

# Type-check codebase
npm run lint

# Build production bundle
npm run build
```

---

## 4. Testing Checklist (Critical Flows)

- [x] **Role & Auth Flow**: Use the **School Account / Role Switcher** in the top bar to switch between *Student (Aarav)*, *Verified Teacher (Smt. Meera Sharma)*, *School Admin (Dr. Rajesh Verma)*, and *Education Officer (Smt. Kavita Nair)*, or sign in via Google OAuth / School Phone OTP.
- [x] **Digital Library Search & Filters**: Filter by Class (`Class 6`–`Class 10`), Subject (`Mathematics`, `Science`, `Social Studies`, `English`, `Hindi`, `Urdu`), Language (`en`, `hi`, `ur`), and Type (`textbook`, `worksheet`, `question_paper`, `notes`, `video`, `audio`), and sort by popularity, recency, or file size.
- [x] **In-Browser Reader & Offline Caching**: Click **Open Reader** on any resource, flip pages, toggle `A / A+ / A++` font sizes, click **Save for Offline** (persists to PostgreSQL `bookmarks` + local offline cache), or click **Download Printable Pack**.
- [x] **3-Step Teacher Upload & Admin Approval**: Click **Teacher Upload**, complete the 3-step form, then open **Admin Console → Pending Uploads** to approve or reject the resource with reviewer comments.
- [x] **Q&A Forum & Best Practices**: Filter between Student Doubts and Teacher Best Practices, post a new question or answer, upvote **Helpful**, mark **Best Answer**, and test the **Report** moderation flow.
- [x] **Multilingual & RTL Layout**: Switch between `English`, `हिन्दी`, and `اردو` in the utility bar and verify that Urdu automatically switches the page layout to Right-to-Left (`dir="rtl"`).
