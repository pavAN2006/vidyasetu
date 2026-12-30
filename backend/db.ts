import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.join(__dirname, 'data');
export const UPLOADS_DIR = path.join(__dirname, 'uploads');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const DB_PATH = process.env.VIDYASETU_DB_PATH || path.join(DATA_DIR, 'vidyasetu.db');

export const db = new DatabaseSync(DB_PATH);

export function hashPassword(password: string, existingSalt?: string): string {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256').toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function initDatabase(): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('student','teacher','admin','officer')),
      display_name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      grade TEXT NOT NULL,
      subject TEXT NOT NULL,
      language TEXT NOT NULL,
      file_name TEXT,
      file_url TEXT,
      content_type TEXT NOT NULL DEFAULT 'text',
      size_kb INTEGER NOT NULL DEFAULT 48,
      author_id TEXT,
      author_name TEXT NOT NULL DEFAULT 'Class Teacher',
      is_teacher_pick INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending_review',
      description TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      book_id TEXT PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activity_progress (
      id TEXT PRIMARY KEY,
      activity_type TEXT NOT NULL,
      item_id TEXT NOT NULL,
      grade TEXT NOT NULL,
      language TEXT NOT NULL,
      stars_earned INTEGER NOT NULL DEFAULT 1,
      score INTEGER NOT NULL DEFAULT 100,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS questions (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      grade TEXT NOT NULL,
      subject_label TEXT NOT NULL,
      status TEXT NOT NULL,
      answer_text TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS uploads (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      grade TEXT NOT NULL,
      subject TEXT NOT NULL,
      language TEXT NOT NULL,
      size_kb INTEGER NOT NULL,
      status TEXT NOT NULL,
      is_teacher_pick INTEGER NOT NULL DEFAULT 0,
      payload_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ai_cache (
      cache_key TEXT PRIMARY KEY,
      task TEXT NOT NULL,
      response_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS book_text_cache (
      cache_url TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      pages_json TEXT NOT NULL,
      total_pages INTEGER NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const countRow = db.prepare('SELECT COUNT(*) as cnt FROM users').get() as { cnt: number };
  if (countRow.cnt === 0) {
    const insertUser = db.prepare(
      'INSERT INTO users (id, username, password_hash, role, display_name, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const now = new Date().toISOString();
    const demoPass = process.env.DEMO_SEED_PASSWORD || 'vidyasetu-demo';
    insertUser.run('u-student', 'student', hashPassword(demoPass), 'student', 'Primary Student', now);
    insertUser.run('u-teacher', 'teacher', hashPassword(demoPass), 'teacher', 'Class Teacher', now);
    insertUser.run('u-admin', 'admin', hashPassword(demoPass), 'admin', 'School Admin', now);
    insertUser.run('u-officer', 'officer', hashPassword(demoPass), 'officer', 'Education Officer', now);
  }

  // Seed initial Q&A items if empty
  const qaCount = db.prepare('SELECT COUNT(*) as cnt FROM questions').get() as { cnt: number };
  if (qaCount.cnt === 0) {
    const insertQa = db.prepare(
      'INSERT INTO questions (id, question, grade, subject_label, status, answer_text, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertQa.run(
      'qa-1',
      'Why do leaves look green?',
      'Class 3',
      'EVS',
      'answered',
      'Leaves look green because they contain chlorophyll, a natural green pigment that captures sunlight to make food for the plant.',
      '2026-07-06'
    );
    insertQa.run('qa-2', 'भिन्न कैसे जोड़ें?', 'Class 5', 'Maths', 'waiting', null, '2026-07-07');
    insertQa.run('qa-3', 'ನನ್ನ ಪುಸ್ತಕ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?', 'Class 1', 'ಕನ್ನಡ', 'waiting', null, '2026-07-07');
  }

  // Seed initial reading-list bookmarks if empty
  const bmCount = db.prepare('SELECT COUNT(*) as cnt FROM bookmarks').get() as { cnt: number };
  if (bmCount.cnt === 0) {
    const insertBm = db.prepare(
      'INSERT INTO bookmarks (book_id, title, created_at) VALUES (?, ?, ?)'
    );
    const now = new Date().toISOString();
    insertBm.run('c2-mangoes', 'Count with Mangoes', now);
    insertBm.run('c3-plants-kn', 'ನಮ್ಮ ಸುತ್ತಲಿನ ಸಸ್ಯಗಳು', now);
    insertBm.run('book-kalam-hi', 'डॉ. कलाम के बड़े सपने', now);
  }
}
