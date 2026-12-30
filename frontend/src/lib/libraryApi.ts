import { ContentLanguage, GradeLevel, LibraryBookItem } from '../types.ts';

export const LIBRARY_CACHE_KEY = 'vidyasetu_library_cache_v1';
export const BOOK_PAGES_CACHE_KEY = 'vidyasetu_book_pages_v1';
const REQUEST_TIMEOUT_MS = 7000;
const ALL_GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

interface LibraryCachePayload {
  updatedAt: string;
  queries: Record<string, LibraryBookItem[]>;
}

function readCache(): LibraryCachePayload {
  if (typeof window === 'undefined') return { updatedAt: '', queries: {} };
  try {
    const raw = window.localStorage.getItem(LIBRARY_CACHE_KEY);
    if (!raw) return { updatedAt: '', queries: {} };
    const parsed = JSON.parse(raw) as Partial<LibraryCachePayload>;
    if (!parsed || typeof parsed.queries !== 'object' || !parsed.queries) {
      return { updatedAt: '', queries: {} };
    }
    return {
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      queries: parsed.queries,
    };
  } catch {
    return { updatedAt: '', queries: {} };
  }
}

function writeCache(payload: LibraryCachePayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LIBRARY_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors on constrained devices
  }
}

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

export function getCachedBooksForQuery(query: string): LibraryBookItem[] {
  const cache = readCache();
  const key = normalizeQuery(query);
  if (!key) {
    return getAllCachedWebBooks();
  }
  if (Array.isArray(cache.queries[key])) {
    return cache.queries[key];
  }
  // Fallback: match against any cached books by title/author
  const seen = new Set<string>();
  const matches: LibraryBookItem[] = [];
  for (const list of Object.values(cache.queries)) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (seen.has(item.id)) continue;
      if (
        item.title.toLowerCase().includes(key) ||
        item.author.toLowerCase().includes(key) ||
        item.description.toLowerCase().includes(key)
      ) {
        seen.add(item.id);
        matches.push(item);
      }
    }
  }
  return matches;
}

export function getAllCachedWebBooks(): LibraryBookItem[] {
  const cache = readCache();
  const seen = new Set<string>();
  const result: LibraryBookItem[] = [];
  for (const list of Object.values(cache.queries)) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        result.push(item);
      }
    }
  }
  return result;
}

function mapLanguageCode(codes?: string[]): ContentLanguage | 'multi' {
  if (!codes || codes.length === 0) return 'en';
  if (codes.some((c) => c === 'kan' || c === 'kn')) return 'kn';
  if (codes.some((c) => c === 'hin' || c === 'hi')) return 'hi';
  if (codes.some((c) => c === 'eng' || c === 'en')) return 'en';
  return 'multi';
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number,
  outerSignal?: AbortSignal
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  const onOuterAbort = () => controller.abort();
  outerSignal?.addEventListener('abort', onOuterAbort, { once: true });

  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    window.clearTimeout(timeoutId);
    outerSignal?.removeEventListener('abort', onOuterAbort);
  }
}

interface OpenLibraryDoc {
  key?: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  language?: string[];
  subject?: string[];
  ia?: string[];
}

interface GutendexBook {
  id: number;
  title?: string;
  authors?: Array<{ name?: string }>;
  languages?: string[];
  subjects?: string[];
  formats?: Record<string, string>;
}

export interface SearchPublicBooksResult {
  books: LibraryBookItem[];
  fromCache: boolean;
  hadError: boolean;
}

export async function searchPublicBooks(
  query: string,
  signal?: AbortSignal
): Promise<SearchPublicBooksResult> {
  const cleanKey = normalizeQuery(query);
  if (!cleanKey) {
    return { books: getAllCachedWebBooks(), fromCache: true, hadError: false };
  }

  const encoded = encodeURIComponent(query.trim());
  // Scope public API searches to children's / juvenile subjects
  const openLibraryUrl = `https://openlibrary.org/search.json?q=${encoded}&subject=children&limit=6`;
  const gutendexUrl = `https://gutendex.com/books/?search=${encoded}&topic=children`;

  const [olRes, gxRes] = await Promise.allSettled([
    fetchWithTimeout(openLibraryUrl, REQUEST_TIMEOUT_MS, signal).then((r) => {
      if (!r.ok) throw new Error(`Open Library HTTP ${r.status}`);
      return r.json() as Promise<{ docs?: OpenLibraryDoc[] }>;
    }),
    fetchWithTimeout(gutendexUrl, REQUEST_TIMEOUT_MS, signal).then((r) => {
      if (!r.ok) throw new Error(`Gutendex HTTP ${r.status}`);
      return r.json() as Promise<{ results?: GutendexBook[] }>;
    }),
  ]);

  if (signal?.aborted) {
    return { books: [], fromCache: false, hadError: false };
  }

  const combined: LibraryBookItem[] = [];
  let hadError = false;

  if (olRes.status === 'fulfilled' && Array.isArray(olRes.value.docs)) {
    for (const doc of olRes.value.docs.slice(0, 6)) {
      if (!doc.key || !doc.title) continue;
      const author = doc.author_name?.[0] || 'Unknown author';
      const coverUrl =
        typeof doc.cover_i === 'number'
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
          : undefined;
      const iaId = Array.isArray(doc.ia) && doc.ia.length > 0 ? doc.ia[0] : undefined;
      const yearPart = doc.first_publish_year ? `First published ${doc.first_publish_year}. ` : '';
      const subjectPart = doc.subject?.[0] ? `Topic: ${doc.subject[0]}.` : 'Public catalog entry.';

      combined.push({
        id: `ol-${doc.key.replace(/[^a-zA-Z0-9_-]/g, '')}`,
        title: doc.title,
        author,
        description: `${yearPart}${subjectPart}`,
        source: 'open_library',
        sourceLabel: 'Open Library',
        category: 'web_books',
        genre: 'stories',
        readMinutes: 5,
        language: mapLanguageCode(doc.language),
        grades: ALL_GRADES,
        coverUrl,
        iaId,
        externalUrl: `https://openlibrary.org${doc.key}`,
        destinationDomain: iaId ? 'archive.org' : 'openlibrary.org',
      });
    }
  } else if (olRes.status === 'rejected') {
    hadError = true;
  }

  if (gxRes.status === 'fulfilled' && Array.isArray(gxRes.value.results)) {
    for (const book of gxRes.value.results.slice(0, 6)) {
      if (!book.title) continue;
      const author = book.authors?.[0]?.name || 'Public domain author';
      const coverUrl = book.formats?.['image/jpeg'];
      const textUrl =
        book.formats?.['text/plain; charset=utf-8'] ||
        book.formats?.['text/plain'] ||
        book.formats?.['text/plain; charset=us-ascii'];
      const readUrl =
        book.formats?.['text/html'] ||
        book.formats?.['text/html; charset=utf-8'] ||
        `https://www.gutenberg.org/ebooks/${book.id}`;
      const subjectPart = book.subjects?.[0]
        ? book.subjects[0]
        : 'Free Project Gutenberg public-domain ebook.';

      combined.push({
        id: `gx-${book.id}`,
        title: book.title,
        author,
        description: subjectPart,
        source: 'gutendex',
        sourceLabel: 'Gutendex',
        category: 'web_books',
        genre: 'stories',
        readMinutes: 6,
        language: mapLanguageCode(book.languages),
        grades: ALL_GRADES,
        coverUrl,
        textUrl,
        externalUrl: readUrl,
        destinationDomain: readUrl.includes('gutenberg.org') ? 'gutenberg.org' : 'gutendex.com',
      });
    }
  } else if (gxRes.status === 'rejected') {
    hadError = true;
  }

  if (combined.length > 0) {
    const cache = readCache();
    cache.updatedAt = new Date().toISOString();
    cache.queries[cleanKey] = combined;
    writeCache(cache);
    return { books: combined, fromCache: false, hadError };
  }

  const cached = getCachedBooksForQuery(cleanKey);
  if (cached.length > 0) {
    return { books: cached, fromCache: true, hadError };
  }

  return { books: [], fromCache: false, hadError };
}

export interface BookPagesPayload {
  title: string;
  pages: string[];
  totalPages: number;
  fromCache: boolean;
  error?: string;
}

function readBookPagesCache(): Record<string, BookPagesPayload> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(BOOK_PAGES_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, BookPagesPayload>) : {};
  } catch {
    return {};
  }
}

function writeBookPagesCache(key: string, payload: BookPagesPayload): void {
  if (typeof window === 'undefined') return;
  try {
    const current = readBookPagesCache();
    current[key] = payload;
    window.localStorage.setItem(BOOK_PAGES_CACHE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchBookPages(
  book: LibraryBookItem
): Promise<BookPagesPayload> {
  const key = book.textUrl || book.id;
  const cache = readBookPagesCache();
  const cached = cache[key];
  if (
    cached &&
    Array.isArray(cached.pages) &&
    cached.pages.length > 1 &&
    !cached.error
  ) {
    return { ...cached, fromCache: true };
  }

  if (!book.textUrl) {
    return {
      title: book.title,
      pages: [book.description],
      totalPages: 1,
      fromCache: false,
      error: 'No full-text URL is available for this book.',
    };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 16000);
  try {
    const res = await fetch(
      `/api/library/read?url=${encodeURIComponent(book.textUrl)}`,
      { signal: controller.signal }
    );
    const data = (await res.json().catch(() => ({}))) as {
      title?: string;
      pages?: string[];
      totalPages?: number;
      error?: string;
    };

    if (!res.ok) {
      return {
        title: book.title,
        pages: [],
        totalPages: 0,
        fromCache: false,
        error: data.error || `Could not load book (HTTP ${res.status}).`,
      };
    }

    if (Array.isArray(data.pages) && data.pages.length > 0) {
      const payload: BookPagesPayload = {
        title: data.title || book.title,
        pages: data.pages,
        totalPages: data.totalPages || data.pages.length,
        fromCache: false,
      };
      writeBookPagesCache(key, payload);
      return payload;
    }

    return {
      title: book.title,
      pages: [],
      totalPages: 0,
      fromCache: false,
      error: 'No readable pages returned from book server.',
    };
  } catch (err) {
    return {
      title: book.title,
      pages: [],
      totalPages: 0,
      fromCache: false,
      error: err instanceof Error ? err.message : 'Unable to reach VidyaSetu book API.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
