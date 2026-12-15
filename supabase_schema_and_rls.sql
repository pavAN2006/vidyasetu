-- ============================================================================
-- VIDYASETU: GOVERNMENT SCHOOL DIGITAL LIBRARY & COMMUNITY PLATFORM
-- PostgreSQL Schema + Row-Level Security (RLS) Policies + Seed Data
-- ============================================================================

CREATE TABLE IF NOT EXISTS schools (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  udise_code TEXT NOT NULL UNIQUE,
  district TEXT NOT NULL,
  state TEXT NOT NULL,
  student_count INTEGER NOT NULL DEFAULT 0,
  teacher_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student', -- 'student' | 'teacher' | 'school_admin' | 'super_admin'
  school_id INTEGER REFERENCES schools(id),
  class_grade TEXT NOT NULL DEFAULT 'Class 8',
  preferred_language TEXT NOT NULL DEFAULT 'en',
  verified_teacher BOOLEAN NOT NULL DEFAULT FALSE,
  contribution_points INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  kind TEXT NOT NULL, -- 'class' | 'subject'
  code TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  sort_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS resources (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  class_grade TEXT NOT NULL,
  subject TEXT NOT NULL,
  language TEXT NOT NULL,
  resource_type TEXT NOT NULL, -- 'textbook' | 'worksheet' | 'question_paper' | 'notes' | 'video' | 'audio'
  author_name TEXT NOT NULL,
  uploader_uid TEXT NOT NULL,
  school_id INTEGER REFERENCES schools(id),
  license TEXT NOT NULL DEFAULT 'CC BY-SA 4.0 (Open Gov Ed)',
  tags_csv TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'approved', -- 'pending' | 'approved' | 'rejected'
  reviewer_comment TEXT NOT NULL DEFAULT '',
  reviewed_by_uid TEXT NOT NULL DEFAULT '',
  is_teacher_pick BOOLEAN NOT NULL DEFAULT FALSE,
  views_count INTEGER NOT NULL DEFAULT 0,
  downloads_count INTEGER NOT NULL DEFAULT 0,
  file_size_kb INTEGER NOT NULL DEFAULT 120,
  page_count INTEGER NOT NULL DEFAULT 8,
  content_body TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS resource_files (
  id SERIAL PRIMARY KEY,
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT 'application/pdf',
  file_size_kb INTEGER NOT NULL DEFAULT 120,
  scan_status TEXT NOT NULL DEFAULT 'clean',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  label_en TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS collections (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  creator_uid TEXT NOT NULL,
  creator_name TEXT NOT NULL,
  class_grade TEXT NOT NULL,
  subject TEXT NOT NULL,
  resource_ids_csv TEXT NOT NULL DEFAULT '',
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookmarks (
  id SERIAL PRIMARY KEY,
  user_uid TEXT NOT NULL,
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  last_page_read INTEGER NOT NULL DEFAULT 1,
  progress_percent INTEGER NOT NULL DEFAULT 15,
  saved_offline BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  class_grade TEXT NOT NULL,
  subject TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  author_uid TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL DEFAULT 'student',
  is_best_practice BOOLEAN NOT NULL DEFAULT FALSE,
  attachment_title TEXT NOT NULL DEFAULT '',
  upvotes_count INTEGER NOT NULL DEFAULT 0,
  answers_count INTEGER NOT NULL DEFAULT 0,
  resolved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS answers (
  id SERIAL PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  author_uid TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL DEFAULT 'teacher',
  verified_teacher BOOLEAN NOT NULL DEFAULT FALSE,
  is_best_answer BOOLEAN NOT NULL DEFAULT FALSE,
  helpful_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS votes (
  id SERIAL PRIMARY KEY,
  user_uid TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id INTEGER NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  reporter_uid TEXT NOT NULL,
  reporter_name TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id INTEGER NOT NULL,
  target_title TEXT NOT NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS moderation_actions (
  id SERIAL PRIMARY KEY,
  actor_uid TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  action_type TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id INTEGER NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_uid TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'info',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Full-Text Search Index on Resources
CREATE INDEX IF NOT EXISTS idx_resources_fts
  ON resources USING GIN (to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(tags_csv, '')));

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES PER ROLE
-- ============================================================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE moderation_actions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION current_app_role() RETURNS TEXT AS $$
  SELECT role FROM public.users WHERE uid = current_setting('app.current_user_uid', true);
$$ LANGUAGE sql STABLE;

CREATE OR REPLACE FUNCTION current_app_school_id() RETURNS INTEGER AS $$
  SELECT school_id FROM public.users WHERE uid = current_setting('app.current_user_uid', true);
$$ LANGUAGE sql STABLE;

-- Resources: Approved resources visible to all; pending/rejected visible to uploader, school_admin, super_admin
CREATE POLICY resources_read_policy ON resources
  FOR SELECT USING (
    status = 'approved'
    OR uploader_uid = current_setting('app.current_user_uid', true)
    OR (current_app_role() = 'school_admin' AND school_id = current_app_school_id())
    OR current_app_role() = 'super_admin'
  );

CREATE POLICY resources_insert_policy ON resources
  FOR INSERT WITH CHECK (current_app_role() IN ('teacher', 'school_admin', 'super_admin'));

CREATE POLICY resources_update_policy ON resources
  FOR UPDATE USING (
    (current_app_role() = 'school_admin' AND school_id = current_app_school_id())
    OR current_app_role() = 'super_admin'
  );

-- Bookmarks: Private to the owning student/teacher
CREATE POLICY bookmarks_isolation_policy ON bookmarks
  FOR ALL USING (user_uid = current_setting('app.current_user_uid', true));

-- Reports & Moderation Actions: Readable/updatable by School Admin and Super Admin
CREATE POLICY reports_admin_policy ON reports
  FOR SELECT USING (current_app_role() IN ('school_admin', 'super_admin'));
