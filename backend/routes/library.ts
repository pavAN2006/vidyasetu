import dns from 'node:dns';
import type { Request, Response } from 'express';
import { db } from '../db.ts';

dns.setDefaultResultOrder('ipv4first');

const ALLOWED_HOSTS = new Set([
  'gutenberg.org',
  'www.gutenberg.org',
  'gutendex.com',
  'www.gutendex.com',
]);

function isAllowedGutenbergUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed;
  } catch {
    return null;
  }
}

function buildGutenbergCandidateUrls(primaryUrl: string): string[] {
  const candidates = [primaryUrl];
  const idMatch =
    primaryUrl.match(/\/pg(\d+)\.txt/i) ||
    primaryUrl.match(/\/files\/(\d+)\//i) ||
    primaryUrl.match(/\/ebooks\/(\d+)/i);

  if (idMatch?.[1]) {
    const id = idMatch[1];
    const mirrors = [
      `https://www.gutenberg.org/cache/epub/${id}/pg${id}.txt`,
      `https://www.gutenberg.org/files/${id}/${id}-0.txt`,
      `https://www.gutenberg.org/files/${id}/${id}.txt`,
    ];
    for (const m of mirrors) {
      if (!candidates.includes(m)) candidates.push(m);
    }
  }
  return candidates;
}

export function stripGutenbergBoilerplate(rawText: string): { title: string; body: string } {
  const titleMatch = rawText.match(/^Title:\s*(.+)$/im);
  const title = titleMatch ? titleMatch[1].trim() : 'Project Gutenberg Story';

  let text = rawText.replace(/\r\n/g, '\n');

  const startIdx = text.search(/\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  if (startIdx !== -1) {
    const afterStart = text.indexOf('\n', startIdx);
    if (afterStart !== -1) {
      text = text.slice(afterStart + 1);
    }
  }

  const endIdx = text.search(/\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  if (endIdx !== -1) {
    text = text.slice(0, endIdx);
  }

  return { title, body: text.trim() };
}

export function paginateIntoKidPages(body: string, targetChars = 1500): string[] {
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 0);

  if (paragraphs.length === 0) return ['No readable text was found for this book.'];

  const pages: string[] = [];
  let current = '';

  for (const para of paragraphs) {
    if (!current) {
      current = para;
      continue;
    }
    if (current.length + para.length + 2 <= targetChars) {
      current = `${current}\n\n${para}`;
    } else {
      pages.push(current);
      current = para;
    }
  }
  if (current) pages.push(current);
  return pages.slice(0, 240);
}

export async function handleLibraryReadRequest(req: Request, res: Response): Promise<void> {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
  if (!rawUrl) {
    res.status(400).json({ error: 'Missing required query parameter: url' });
    return;
  }

  const safeUrl = isAllowedGutenbergUrl(rawUrl);
  if (!safeUrl) {
    res.status(400).json({
      error: 'Blocked URL: only gutenberg.org, www.gutenberg.org, and gutendex.com URLs are allowed.',
    });
    return;
  }

  const normalizedUrl = safeUrl.toString();

  // Check SQLite cache first
  const cached = db
    .prepare('SELECT title, pages_json, total_pages FROM book_text_cache WHERE cache_url = ?')
    .get(normalizedUrl) as { title: string; pages_json: string; total_pages: number } | undefined;

  if (cached) {
    try {
      res.json({
        title: cached.title,
        pages: JSON.parse(cached.pages_json) as string[],
        totalPages: cached.total_pages,
        fromCache: true,
      });
      return;
    } catch {
      // Refetch if cache row corrupted
    }
  }

  const candidateUrls = buildGutenbergCandidateUrls(normalizedUrl);
  let lastError = 'Failed to fetch Project Gutenberg text';

  for (const candidateUrl of candidateUrls) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 14000);
    try {
      const upstream = await fetch(candidateUrl, {
        signal: controller.signal,
        redirect: 'follow',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (compatible; VidyaSetu-Library/1.0; +https://github.com/pavAN2006/vidyasetu)',
          Accept: 'text/plain, text/html;q=0.9, */*;q=0.8',
        },
      });
      if (!upstream.ok) {
        lastError = `Upstream book server returned HTTP ${upstream.status}`;
        continue;
      }

      const rawText = await upstream.text();
      if (!rawText || rawText.trim().length < 200) {
        lastError = 'Upstream book text was unexpectedly empty';
        continue;
      }

      const { title, body } = stripGutenbergBoilerplate(rawText);
      const pages = paginateIntoKidPages(body, 1500);

      db.prepare(
        'INSERT OR REPLACE INTO book_text_cache (cache_url, title, pages_json, total_pages, updated_at) VALUES (?, ?, ?, ?, ?)'
      ).run(normalizedUrl, title, JSON.stringify(pages), pages.length, new Date().toISOString());

      res.json({
        title,
        pages,
        totalPages: pages.length,
        fromCache: false,
      });
      return;
    } catch (err) {
      lastError = err instanceof Error ? err.message : 'Network error fetching book';
    } finally {
      clearTimeout(timeout);
    }
  }

  res.status(502).json({ error: lastError });
}
