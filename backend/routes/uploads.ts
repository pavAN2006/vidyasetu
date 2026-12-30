import express, { Request, Response } from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { db, UPLOADS_DIR } from '../db.ts';

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const base = path
      .basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);
    const stored = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${base || 'lesson'}.pdf`;
    cb(null, stored);
  },
});

const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = path.extname(file.originalname).toLowerCase() === '.pdf';
    if (isPdfMime || isPdfExt) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files (up to 5 MB) are allowed.'));
    }
  },
});

export const uploadsRouter = express.Router();

// =========================================================================
// BOOKMARKS REST ENDPOINTS
// =========================================================================
uploadsRouter.get('/bookmarks', (_req: Request, res: Response) => {
  const rows = db.prepare('SELECT book_id, title, created_at FROM bookmarks ORDER BY created_at DESC').all();
  res.json({ bookmarks: rows });
});

uploadsRouter.post('/bookmarks', (req: Request, res: Response) => {
  const { bookId, title } = (req.body || {}) as { bookId?: string; title?: string };
  if (!bookId?.trim()) {
    res.status(400).json({ error: 'bookId is required' });
    return;
  }
  const cleanId = bookId.trim();
  const createdAt = new Date().toISOString();
  db.prepare('INSERT OR REPLACE INTO bookmarks (book_id, title, created_at) VALUES (?, ?, ?)').run(
    cleanId,
    (title || cleanId).trim(),
    createdAt
  );
  res.status(201).json({ ok: true, bookId: cleanId });
});

uploadsRouter.delete('/bookmarks/:bookId', (req: Request, res: Response) => {
  const bookId = decodeURIComponent(String(req.params.bookId || '')).trim();
  if (!bookId) {
    res.status(400).json({ error: 'bookId is required' });
    return;
  }
  db.prepare('DELETE FROM bookmarks WHERE book_id = ?').run(bookId);
  res.json({ ok: true, bookId });
});

// =========================================================================
// UPLOADS & LIBRARY ENDPOINTS
// =========================================================================
uploadsRouter.post('/uploads', (req: Request, res: Response) => {
  const isMultipart = (req.headers['content-type'] || '').includes('multipart/form-data');

  const handlePersist = (file?: Express.Multer.File) => {
    const body = (req.body || {}) as Record<string, string | undefined>;
    const title = (body.title || 'Untitled book').trim();
    const category = (body.category || 'Storybooks').trim();
    const grade = (body.grade || 'Class 2').trim();
    const subject = (body.subject || 'Mathematics').trim();
    const language = (body.language || 'en').trim();
    const authorId = (body.authorId || 'u-teacher').trim();
    const authorName = (body.authorName || 'Class Teacher').trim();
    const description = (body.description || body.prompt || '').trim();

    const id = `lesson-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || id;
    const contentType = file ? 'pdf' : 'text';
    const fileName = file ? file.originalname : body.fileName || `${slug}.html`;
    const fileUrl = file ? `/api/uploads/files/${file.filename}` : null;
    const storedPath = file ? path.join('backend', 'uploads', file.filename) : null;
    const sizeKb = file
      ? Math.max(1, Math.round(file.size / 1024))
      : Math.max(1, Number(body.sizeKb || 48));
    const createdAt = new Date().toISOString();

    db.prepare(
      `INSERT INTO lessons (
        id, slug, title, category, grade, subject, language,
        file_name, file_url, content_type, size_kb,
        author_id, author_name, is_teacher_pick, status, description, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'pending_review', ?, ?)`
    ).run(
      id,
      slug,
      title,
      category,
      grade,
      subject,
      language,
      fileName,
      fileUrl,
      contentType,
      sizeKb,
      authorId,
      authorName,
      description,
      createdAt
    );

    const record = db.prepare('SELECT * FROM lessons WHERE id = ?').get(id);
    res.status(201).json({
      id,
      fileUrl,
      storedPath,
      status: 'pending_review',
      record,
    });
  };

  if (isMultipart) {
    uploadMiddleware.single('file')(req, res, (err: unknown) => {
      if (err) {
        const message = err instanceof Error ? err.message : 'PDF upload failed';
        res.status(400).json({ error: message });
        return;
      }
      handlePersist(req.file);
    });
  } else {
    handlePersist(undefined);
  }
});

uploadsRouter.get('/uploads/files/:filename', (req: Request, res: Response) => {
  const safeName = path.basename(String(req.params.filename || ''));
  if (!safeName || safeName !== req.params.filename || !safeName.toLowerCase().endsWith('.pdf')) {
    res.status(400).json({ error: 'Invalid filename' });
    return;
  }

  const fullPath = path.resolve(UPLOADS_DIR, safeName);
  const uploadsRoot = path.resolve(UPLOADS_DIR);
  if (!fullPath.startsWith(uploadsRoot + path.sep) || !fs.existsSync(fullPath)) {
    res.status(404).json({ error: 'PDF file not found' });
    return;
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${safeName}"`);
  fs.createReadStream(fullPath).pipe(res);
});

const getPublishedLessonsHandler = (_req: Request, res: Response) => {
  const rows = db
    .prepare("SELECT * FROM lessons WHERE status = 'published' ORDER BY created_at DESC")
    .all();
  res.json({ lessons: rows });
};

uploadsRouter.get('/library', getPublishedLessonsHandler);
uploadsRouter.get('/lessons', getPublishedLessonsHandler);

uploadsRouter.get('/admin/uploads', (_req: Request, res: Response) => {
  const rows = db
    .prepare("SELECT * FROM lessons WHERE status = 'pending_review' ORDER BY created_at DESC")
    .all();
  res.json({ uploads: rows });
});

uploadsRouter.patch('/admin/uploads/:id', (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const { decision, isTeacherPick } = (req.body || {}) as {
    decision?: 'approve' | 'reject';
    isTeacherPick?: boolean;
  };

  if (decision !== 'approve' && decision !== 'reject') {
    res.status(400).json({ error: 'decision must be "approve" or "reject"' });
    return;
  }

  const existing = db.prepare('SELECT id, is_teacher_pick FROM lessons WHERE id = ?').get(id) as
    | { id: string; is_teacher_pick: number }
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Upload not found' });
    return;
  }

  const nextStatus = decision === 'approve' ? 'published' : 'rejected';
  const nextPick =
    typeof isTeacherPick === 'boolean' ? (isTeacherPick ? 1 : 0) : existing.is_teacher_pick;

  db.prepare('UPDATE lessons SET status = ?, is_teacher_pick = ? WHERE id = ?').run(
    nextStatus,
    nextPick,
    id
  );

  const updated = db.prepare('SELECT * FROM lessons WHERE id = ?').get(id);
  res.json({ ok: true, status: nextStatus, record: updated });
});

// =========================================================================
// CLASSROOM Q&A ENDPOINTS (/api/qa)
// =========================================================================
uploadsRouter.get('/qa', (_req: Request, res: Response) => {
  const rows = db.prepare('SELECT * FROM questions ORDER BY created_at DESC').all();
  res.json({ questions: rows });
});

uploadsRouter.post('/qa', (req: Request, res: Response) => {
  const { id, question, grade, subjectLabel } = (req.body || {}) as {
    id?: string;
    question?: string;
    grade?: string;
    subjectLabel?: string;
  };
  if (!question?.trim()) {
    res.status(400).json({ error: 'question is required' });
    return;
  }
  const qId = id || `qa-${Date.now()}`;
  const createdAt = new Date().toISOString().slice(0, 10);
  db.prepare(
    `INSERT OR REPLACE INTO questions (id, question, grade, subject_label, status, answer_text, created_at)
     VALUES (?, ?, ?, ?, 'waiting', NULL, ?)`
  ).run(qId, question.trim(), grade || 'Class 2', subjectLabel || 'General', createdAt);
  res.status(201).json({
    ok: true,
    record: {
      id: qId,
      question: question.trim(),
      grade: grade || 'Class 2',
      subject_label: subjectLabel || 'General',
      status: 'waiting',
      answer_text: null,
      created_at: createdAt,
    },
  });
});

uploadsRouter.post('/qa/:id/reply', (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const { answerText } = (req.body || {}) as { answerText?: string };
  if (!answerText?.trim()) {
    res.status(400).json({ error: 'answerText is required' });
    return;
  }
  const result = db
    .prepare("UPDATE questions SET status = 'answered', answer_text = ? WHERE id = ?")
    .run(answerText.trim(), id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Question not found' });
    return;
  }
  res.json({ ok: true, id, status: 'answered', answerText: answerText.trim() });
});

// =========================================================================
// PROGRESS & OFFICER ANALYTICS ENDPOINTS
// =========================================================================
uploadsRouter.post('/progress', (req: Request, res: Response) => {
  const { activityType, itemId, grade, language, starsEarned, score } = (req.body || {}) as {
    activityType?: string;
    itemId?: string;
    grade?: string;
    language?: string;
    starsEarned?: number;
    score?: number;
  };
  const id = `prog-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const createdAt = new Date().toISOString();
  db.prepare(
    `INSERT INTO activity_progress (id, activity_type, item_id, grade, language, stars_earned, score, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    activityType || 'quiz',
    itemId || 'unknown',
    grade || 'Class 2',
    language || 'en',
    Number(starsEarned ?? 1),
    Number(score ?? 100),
    createdAt
  );
  const progress = db
    .prepare('SELECT COUNT(*) as cnt, COALESCE(SUM(stars_earned), 0) as stars FROM activity_progress')
    .get() as { cnt: number; stars: number };

  res.status(201).json({
    ok: true,
    id,
    completionsCount: progress.cnt,
    starsEarnedTotal: progress.stars,
  });
});

uploadsRouter.get('/officer/metrics', (_req: Request, res: Response) => {
  const published = db
    .prepare("SELECT COUNT(*) as cnt FROM lessons WHERE status = 'published'")
    .get() as { cnt: number };
  const pending = db
    .prepare("SELECT COUNT(*) as cnt FROM lessons WHERE status = 'pending_review'")
    .get() as { cnt: number };
  const progress = db
    .prepare('SELECT COUNT(*) as cnt, COALESCE(SUM(stars_earned), 0) as stars FROM activity_progress')
    .get() as { cnt: number; stars: number };
  const questions = db.prepare('SELECT COUNT(*) as cnt FROM questions').get() as { cnt: number };
  const byGrade = db
    .prepare('SELECT grade, COUNT(*) as cnt FROM activity_progress GROUP BY grade')
    .all();
  const byLang = db
    .prepare('SELECT language, COUNT(*) as cnt FROM activity_progress GROUP BY language')
    .all();

  res.json({
    publishedCount: published.cnt,
    pendingCount: pending.cnt,
    completionsCount: progress.cnt,
    starsTotal: progress.stars,
    questionsCount: questions.cnt,
    byGrade,
    byLang,
  });
});
