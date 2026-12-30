import dns from 'node:dns';
import express from 'express';
import dotenv from 'dotenv';

dns.setDefaultResultOrder('ipv4first');
import { db, initDatabase, verifyPassword } from './db.ts';
import {
  AuthedRequest,
  clearAuthCookie,
  requireAuth,
  requireRole,
  ServerUserRole,
  setAuthCookie,
  signJwt,
} from './auth.ts';
import { handleAiRequest } from './routes/ai.ts';
import { handleLibraryReadRequest } from './routes/library.ts';
import { uploadsRouter } from './routes/uploads.ts';

dotenv.config();
initDatabase();

const app = express();
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'vidyasetu-server', time: new Date().toISOString() });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = (req.body || {}) as { username?: string; password?: string };
  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  const user = db
    .prepare('SELECT id, username, password_hash, role, display_name FROM users WHERE username = ?')
    .get(username) as
    | {
        id: string;
        username: string;
        password_hash: string;
        role: ServerUserRole;
        display_name: string;
      }
    | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = signJwt({
    sub: user.id,
    username: user.username,
    role: user.role,
    displayName: user.display_name,
  });
  setAuthCookie(res, token);
  res.json({
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      displayName: user.display_name,
    },
  });
});

app.post('/api/auth/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
  res.json({ user: req.user });
});

app.get('/api/library/read', (req, res) => {
  void handleLibraryReadRequest(req, res);
});

app.post('/api/ai', (req, res) => {
  void handleAiRequest(req, res);
});

app.use('/api', uploadsRouter);

app.get('/api/admin/queue', requireAuth, requireRole('admin', 'officer'), (_req, res) => {
  const rows = db.prepare('SELECT * FROM uploads ORDER BY updated_at DESC').all();
  res.json({ uploads: rows });
});

app.get('/api/officer/summary', requireAuth, requireRole('officer'), (_req, res) => {
  const questionsCount = db.prepare('SELECT COUNT(*) as cnt FROM questions').get() as { cnt: number };
  const uploadsCount = db.prepare('SELECT COUNT(*) as cnt FROM uploads').get() as { cnt: number };
  const progressCount = db.prepare('SELECT COUNT(*) as cnt FROM activity_progress').get() as { cnt: number };
  res.json({
    questionsCount: questionsCount.cnt,
    uploadsCount: uploadsCount.cnt,
    progressCount: progressCount.cnt,
  });
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`VidyaSetu API server listening on http://localhost:${port}`);
});
