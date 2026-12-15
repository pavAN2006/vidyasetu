import type { LibraryBook, LibraryLanguage } from '../data/libraryCatalog.ts';

const CACHE_KEY = 'vidyasetu_library_cache_v1';
const GUTENDEX_URL = 'https://gutendex.com/books/';
const OPEN_LIBRARY_URL = 'https://openlibrary.org/search.json';

interface GutendexBook {
  id: number;
  title: string;
  authors?: { name: string }[];
  languages?: string[];
  formats?: Record<string, string>;
}

interface OpenLibraryBook {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  ia?: string[];
  language?: string[];
  has_fulltext?: boolean;
}

interface CacheRecord {
  books: LibraryBook[];
  updatedAt: number;
}

export interface LibrarySearchResult {
  books: LibraryBook[];
  fromCache: boolean;
  hadNetworkError: boolean;
}

function languageFromCodes(codes: string[] = []): LibraryLanguage {
  const found = codes.map(code => code.toLowerCase()).find(code =>
    ['en', 'eng', 'kn', 'kan', 'hi', 'hin'].includes(code),
  );
  if (!found) return 'multi';
  return found.startsWith('kn') || found === 'kan' ? 'kn' : found.startsWith('hi') || found === 'hin' ? 'hi' : 'en';
}

function secureHttpsUrl(value: string | undefined, fallback: string) {
  if (!value) return fallback;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

function getCache(): Record<string, CacheRecord> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, CacheRecord>;
  } catch {
    return {};
  }
}

function writeCache(queryKey: string, books: LibraryBook[]) {
  try {
    const cache = getCache();
    cache[queryKey] = { books, updatedAt: Date.now() };
    const recent = Object.entries(cache).sort((a, b) => b[1].updatedAt - a[1].updatedAt).slice(0, 30);
    localStorage.setItem(CACHE_KEY, JSON.stringify(Object.fromEntries(recent)));
  } catch (error) {
    console.warn('Unable to cache library search results.', error);
  }
}

export function getCachedLibraryBooks(query = ''): LibraryBook[] {
  const queryKey = query.trim().toLocaleLowerCase() || 'children';
  return getCache()[queryKey]?.books || [];
}

function mapGutendex(book: GutendexBook): LibraryBook {
  const formats = book.formats || {};
  const defaultReadUrl = `https://www.gutenberg.org/ebooks/${book.id}`;
  const readUrl = secureHttpsUrl(formats['text/html'] ||
    formats['text/html; charset=utf-8'] ||
    formats['text/plain; charset=utf-8'], defaultReadUrl);
  return {
    id: `gutenberg-${book.id}`,
    title: book.title,
    author: book.authors?.[0]?.name || 'Unknown author',
    grade: null,
    subject: 'Web Books',
    language: languageFromCodes(book.languages),
    coverUrl: formats['image/jpeg'] ? secureHttpsUrl(formats['image/jpeg'], '') || undefined : undefined,
    readUrl,
    source: 'Project Gutenberg',
    category: 'Web Books',
    summary: `Public-domain book by ${book.authors?.[0]?.name || 'an unlisted author'}. Open the readable edition on Project Gutenberg.`,
    access: 'web',
  };
}

function mapOpenLibrary(doc: OpenLibraryBook): LibraryBook {
  const archiveId = doc.ia?.[0];
  const readUrl = archiveId
    ? `https://archive.org/details/${encodeURIComponent(archiveId)}`
    : `https://openlibrary.org${doc.key}`;
  return {
    id: `openlibrary-${doc.key.replaceAll('/', '-')}`,
    title: doc.title,
    author: doc.author_name?.[0] || 'Unknown author',
    grade: null,
    subject: 'Web Books',
    language: languageFromCodes(doc.language),
    coverUrl: doc.cover_i && Number.isInteger(doc.cover_i) && doc.cover_i > 0 ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : undefined,
    readUrl,
    source: 'Open Library',
    category: 'Web Books',
    summary: doc.first_publish_year
      ? `Catalog record first published in ${doc.first_publish_year}. Check the Open Library or Internet Archive page for reading and access details.`
      : 'Open Library catalog record. Check the source page for reading and access details.',
    access: 'web',
    publishedYear: doc.first_publish_year,
  };
}

async function fetchGutendex(query: string, signal: AbortSignal) {
  const url = new URL(GUTENDEX_URL);
  if (query.trim()) url.searchParams.set('search', query.trim());
  else url.searchParams.set('topic', 'children');
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Gutendex search failed (${response.status}).`);
  const data = await response.json() as { results?: GutendexBook[] };
  return (data.results || []).map(mapGutendex);
}

async function fetchOpenLibrary(query: string, signal: AbortSignal) {
  const url = new URL(OPEN_LIBRARY_URL);
  url.searchParams.set('q', query.trim() || 'children');
  url.searchParams.set('limit', '12');
  url.searchParams.set('fields', 'key,title,author_name,first_publish_year,cover_i,ia,language,has_fulltext');
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Open Library search failed (${response.status}).`);
  const data = await response.json() as { docs?: OpenLibraryBook[] };
  return (data.docs || [])
    .filter(doc => /^\/(?:works|books)\/OL\d+[A-Z]$/.test(doc.key || '') && doc.title && doc.has_fulltext !== false)
    .map(mapOpenLibrary);
}

export async function searchLibraryBooks(query = '', signal?: AbortSignal): Promise<LibrarySearchResult> {
  const normalizedQuery = query.trim();
  const queryKey = normalizedQuery.toLocaleLowerCase() || 'children';
  const cachedBooks = getCachedLibraryBooks(normalizedQuery);
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { books: cachedBooks, fromCache: cachedBooks.length > 0, hadNetworkError: true };
  }

  const controller = new AbortController();
  const abortFromCaller = () => controller.abort(signal?.reason);
  signal?.addEventListener('abort', abortFromCaller, { once: true });
  try {
    const [gutenberg, openLibrary] = await Promise.allSettled([
      fetchGutendex(normalizedQuery, controller.signal),
      fetchOpenLibrary(normalizedQuery, controller.signal),
    ]);
    const hadNetworkError = gutenberg.status === 'rejected' || openLibrary.status === 'rejected';
    const books = [
      ...(gutenberg.status === 'fulfilled' ? gutenberg.value : []),
      ...(openLibrary.status === 'fulfilled' ? openLibrary.value : []),
    ];
    if (books.length > 0) {
      writeCache(queryKey, books);
      return { books, fromCache: false, hadNetworkError };
    }
    return { books: cachedBooks, fromCache: cachedBooks.length > 0, hadNetworkError };
  } finally {
    signal?.removeEventListener('abort', abortFromCaller);
  }
}
