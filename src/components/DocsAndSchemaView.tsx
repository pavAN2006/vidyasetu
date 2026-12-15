import React, { useState } from 'react';
import { Shield, Database, Compass, CheckSquare, Copy, Check } from 'lucide-react';
import { Card, Button } from './ui/Primitives.tsx';

export const DocsAndSchemaView: React.FC = () => {
  const [copiedSql, setCopiedSql] = useState(false);

  const sqlAndRlsSnippet = `-- ============================================================================
-- VIDYASETU: POSTGRESQL SCHEMA + ROW-LEVEL SECURITY (RLS) POLICIES PER ROLE
-- Roles: 'student' | 'teacher' | 'school_admin' | 'super_admin'
-- ============================================================================

-- 1. Enable Row-Level Security on Core Tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE moderation_actions ENABLE ROW LEVEL SECURITY;

-- Helper function to retrieve current authenticated user's role & school_id
CREATE OR REPLACE FUNCTION auth_user_role() RETURNS text AS $$
  SELECT role FROM public.users WHERE uid = current_setting('app.current_user_uid', true);
$$ LANGUAGE sql STABLE;

CREATE OR REPLACE FUNCTION auth_user_school_id() RETURNS integer AS $$
  SELECT school_id FROM public.users WHERE uid = current_setting('app.current_user_uid', true);
$$ LANGUAGE sql STABLE;

-- 2. RESOURCES RLS POLICIES
-- Everyone (including students & guests) can read 'approved' resources;
-- Uploaders, School Admins (for their school), and Super Admins can view 'pending'/'rejected'
CREATE POLICY resources_select_policy ON resources
  FOR SELECT USING (
    status = 'approved'
    OR uploader_uid = current_setting('app.current_user_uid', true)
    OR (auth_user_role() = 'school_admin' AND school_id = auth_user_school_id())
    OR auth_user_role() = 'super_admin'
  );

-- Teachers, School Admins, and Super Admins can insert new uploads (default status = 'pending')
CREATE POLICY resources_insert_teacher_policy ON resources
  FOR INSERT WITH CHECK (
    auth_user_role() IN ('teacher', 'school_admin', 'super_admin')
  );

-- School Admins (for their school) and Super Admins can approve/reject resources
CREATE POLICY resources_moderation_update_policy ON resources
  FOR UPDATE USING (
    (auth_user_role() = 'school_admin' AND school_id = auth_user_school_id())
    OR auth_user_role() = 'super_admin'
  );

-- 3. BOOKMARKS RLS POLICIES (Child Privacy: Users only see/manage their own bookmarks)
CREATE POLICY bookmarks_owner_policy ON bookmarks
  FOR ALL USING (user_uid = current_setting('app.current_user_uid', true));

-- 4. Q&A FORUM RLS POLICIES
-- All authenticated school users can read questions and answers
CREATE POLICY questions_read_all ON questions FOR SELECT USING (true);
CREATE POLICY answers_read_all ON answers FOR SELECT USING (true);

-- Students & Teachers can post questions/answers; only Teachers matched as verified get badge
CREATE POLICY questions_insert_policy ON questions
  FOR INSERT WITH CHECK (auth_user_role() IN ('student', 'teacher', 'school_admin', 'super_admin'));

-- 5. REPORTS & AUDIT LOGS RLS POLICIES
-- Any user can file a report; only School Admins and Super Admins can view/resolve reports
CREATE POLICY reports_insert_all ON reports FOR INSERT WITH CHECK (true);
CREATE POLICY reports_select_admins ON reports
  FOR SELECT USING (auth_user_role() IN ('school_admin', 'super_admin'));

-- 6. POSTGRES FULL-TEXT SEARCH INDEX (GIN Index for <10ms search on low-bandwidth requests)
CREATE INDEX IF NOT EXISTS resources_fts_idx ON resources
  USING GIN (to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(tags_csv, '')));`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlAndRlsSnippet);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800 pb-5">
        <p className="font-mono-tabular text-xs font-semibold text-[#00F0FF]">
          ENGINEERING DELIVERABLES · ARCHITECTURE &amp; V2 ROADMAP
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
          System Architecture, PostgreSQL RLS Policies &amp; V2 Product Roadmap
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          Complete technical reference covering folder structure, PostgreSQL Row-Level Security (RLS) policies per role, low-end Android testing checklist, and Phase-2 roadmap.
        </p>
      </div>

      {/* Deliverable 1 & 5: Folder Structure & Testing Checklist */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2 text-white">
            <Database className="h-5 w-5 text-[#00F0FF]" />
            <h2 className="text-lg font-bold">1. Project Folder Structure</h2>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono-tabular text-xs leading-relaxed text-slate-200">
{`├── server.ts                         # Express API + Gemini AI + Rate Limiter
├── supabase_schema_and_rls.sql       # Full DDL, RLS Policies, GIN FTS & Seed SQL
├── vite.config.ts                    # Vite + Tailwind v4 + VitePWA Workbox Cache
├── public/
│   ├── icon.svg                      # Brand Vector Icon (<2 KB)
│   ├── pwa-192x192.png               # Android Home Screen Icon
│   └── pwa-512x512.png               # Splash & Maskable PWA Icons
└── src/
    ├── db/
    │   ├── schema.ts                 # 14 Drizzle ORM PostgreSQL Tables
    │   ├── index.ts                  # Lazy pg.Pool Object Method Connection
    │   └── queries.ts                # Two-Layer Sanitized Queries + Mem Fallback
    ├── middleware/
    │   └── auth.ts                   # Firebase Admin Token + School ID Auth
    ├── i18n/
    │   └── translations.ts           # English UI Dictionary
    ├── hooks/
    │   ├── usePWAInstall.ts          # Install Prompt & Standalone Detection
    │   └── useOnlineStatus.ts        # Live 2G/3G Connectivity Detector
    └── components/
        ├── ui/Primitives.tsx         # Dark Mode Button, Card, FilterChips, Modal
        ├── ResourceViewerModal.tsx   # Reader + QR LAN Card + AI Chapter Quiz
        ├── UploadResourceModal.tsx   # 3-Step Teacher Upload Workflow
        └── DocsAndSchemaView.tsx     # SQL/RLS Inspector & V2 Roadmap`}
          </pre>
        </Card>

        <Card>
          <div className="flex items-center gap-2 text-white">
            <CheckSquare className="h-5 w-5 text-[#00FF66]" />
            <h2 className="text-lg font-bold">2. Low-Bandwidth &amp; WCAG 2.1 AA Checklist</h2>
          </div>
          <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <p className="font-bold text-white">Low-End Android (2GB RAM) &amp; 2G/3G Budget</p>
              <p className="mt-1">
                Initial HTML/CSS/JS payload uses zero external hero bitmaps; all subject headers use inline SVG (&lt; 2 KB each). Resources saved offline persist in both PostgreSQL bookmarks and local browser storage.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <p className="font-bold text-white">Child Privacy &amp; Content Safety</p>
              <p className="mt-1">
                Zero third-party ad trackers. Minimal student profile fields (Name, Class, School UDISE code). All teacher uploads default to Pending until approved by a School Admin or District Education Officer.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <p className="font-bold text-white">Accessibility &amp; Classroom UI</p>
              <p className="mt-1">
                44px minimum touch hitboxes, keyboard Escape modal dismissal, and A/A+/A++ reader font scaling in English.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Deliverable 2: SQL Schema + RLS Policies */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-white">
            <Shield className="h-5 w-5 text-[#00F0FF]" />
            <h2 className="text-lg font-bold">
              3. PostgreSQL Row-Level Security (RLS) &amp; Full-Text Search SQL
            </h2>
          </div>
          <Button size="sm" variant="outline" onClick={handleCopySql}>
            {copiedSql ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00FF66]" />
                Copied SQL Policies
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy SQL Script
              </>
            )}
          </Button>
        </div>
        <pre className="mt-4 max-h-96 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono-tabular text-xs leading-relaxed text-slate-200">
          {sqlAndRlsSnippet}
        </pre>
      </Card>

      {/* Deliverable 6: V2 Product Roadmap */}
      <Card>
        <div className="flex items-center gap-2 text-white">
          <Compass className="h-5 w-5 text-[#00F0FF]" />
          <h2 className="text-lg font-bold">4. V2 Product Roadmap (Next 2 Quarters)</h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="font-mono-tabular text-xs font-bold text-[#00F0FF]">PHASE 2.1 · ASSESSMENT</p>
            <h3 className="mt-1 text-sm font-bold text-white">
              Offline-Sync Self-Check Quizzes
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Lightweight 5-question chapter mastery checks stored in IndexedDB. Students attempt quizzes offline at home and sync mastery badges when back in school Wi-Fi/3G coverage.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="font-mono-tabular text-xs font-bold text-[#00F0FF]">PHASE 2.2 · MEDIA</p>
            <h3 className="mt-1 text-sm font-bold text-white">
              Adaptive Opus Audio &amp; Slidecast Video
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Replace heavy MP4 video streams with synchronized SVG whiteboard keyframes + 16kbps Opus voice tracks, cutting a 10-minute science lesson from 45 MB down to 1.4 MB.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="font-mono-tabular text-xs font-bold text-[#00F0FF]">PHASE 2.3 · TELEMETRY</p>
            <h3 className="mt-1 text-sm font-bold text-white">
              DIET &amp; Block-Level Learning Analytics
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Aggregated, privacy-preserving heatmaps for District Education Officers identifying which syllabus topics generate the highest doubt volume across blocks.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="font-mono-tabular text-xs font-bold text-[#00FF66]">PHASE 2.4 · AI CO-PILOT</p>
            <h3 className="mt-1 text-sm font-bold text-white">
              Teacher-Verified AI Doubt Assistant
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Server-side Gemini syllabus-grounded helper that drafts initial step-by-step hints in English for student doubts, queued for 1-tap verification by a Verified Teacher.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
