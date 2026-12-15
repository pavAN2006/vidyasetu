export type LibraryLanguage = 'en' | 'kn' | 'hi' | 'multi';
export type LibrarySource =
  | 'StoryWeaver'
  | 'NCERT'
  | 'KTBS'
  | 'Project Gutenberg'
  | 'Open Library'
  | 'VidyaSetu Local';
export type LibraryCategory = 'Textbooks' | 'Storybooks' | 'Offline-Ready' | 'Web Books';

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  grade: number | null;
  subject: string;
  language: LibraryLanguage;
  coverUrl?: string;
  readUrl?: string;
  source: LibrarySource;
  category: LibraryCategory;
  summary: string;
  access: 'web' | 'offline';
  localLessonId?: number;
  publishedYear?: number;
}

export interface LibraryBookmark extends LibraryBook {
  savedAt: string;
  notes: string;
}

const storyweaver = 'https://storyweaver.org.in/en/stories';
const ncert = 'https://ncert.nic.in/textbook.php';
const ktbs = 'https://textbooks.karnataka.gov.in/textbooks/en';
const epathshala = 'https://epathshala.ncert.gov.in/topics.php';

function portalBook(
  id: string,
  title: string,
  grade: number,
  subject: string,
  language: LibraryLanguage,
  source: 'StoryWeaver' | 'NCERT' | 'KTBS',
  readUrl: string,
  summary: string,
  category: LibraryCategory,
): LibraryBook {
  return {
    id, title, author: source, grade, subject, language, source, readUrl, summary,
    category, access: 'web',
  };
}

export const CURATED_LIBRARY_BOOKS: LibraryBook[] = [
  portalBook('storyweaver-kn-primary', 'Kannada Storybooks — Primary Collection', 1, 'Storybooks', 'kn', 'StoryWeaver',
    `${storyweaver}?language=Kannada&sort=Ratings`, 'Free, open-licensed Kannada stories for young readers.', 'Storybooks'),
  portalBook('storyweaver-hi-primary', 'Hindi Storybooks — Primary Collection', 1, 'Storybooks', 'hi', 'StoryWeaver',
    `${storyweaver}?language=Hindi&sort=Ratings`, 'Free, open-licensed Hindi stories for young readers.', 'Storybooks'),
  portalBook('storyweaver-en-level-1', 'English Storybooks — Reading Level 1', 1, 'Storybooks', 'en', 'StoryWeaver',
    `${storyweaver}?language=English&level=1`, 'Short illustrated stories for beginning readers.', 'Storybooks'),
  portalBook('storyweaver-en-level-2', 'English Storybooks — Reading Level 2', 2, 'Storybooks', 'en', 'StoryWeaver',
    `${storyweaver}?language=English&level=2`, 'Open-licensed stories for growing independent readers.', 'Storybooks'),
  portalBook('storyweaver-stem', 'STEM and Nature Stories', 3, 'EVS', 'multi', 'StoryWeaver',
    `${storyweaver}?category=STEM`, 'Stories exploring science, nature, and the world around us.', 'Storybooks'),
  ...([1, 2, 3, 4, 5] as const).map((grade) => portalBook(
    `ncert-math-${grade}`, `Class ${grade} Mathematics — NCERT Textbooks`, grade, 'Mathematics', 'en', 'NCERT',
    ncert, 'Official NCERT textbook portal. Choose the class and subject on the source site.', 'Textbooks',
  )),
  portalBook('ncert-evs-3', 'Class 3 Environmental Studies — NCERT', 3, 'EVS', 'en', 'NCERT',
    ncert, 'Official NCERT textbook portal for primary environmental studies.', 'Textbooks'),
  portalBook('ncert-hindi-4', 'Class 4 Hindi — NCERT', 4, 'Hindi', 'hi', 'NCERT',
    ncert, 'Official NCERT textbook portal. Select the class and language on the source site.', 'Textbooks'),
  portalBook('ncert-english-1', 'Class 1 English — NCERT', 1, 'English', 'en', 'NCERT',
    ncert, 'Official NCERT textbook portal. Select the class and language on the source site.', 'Textbooks'),
  portalBook('ncert-english-5', 'Class 5 English — NCERT', 5, 'English', 'en', 'NCERT',
    ncert, 'Official NCERT textbook portal. Select the class and language on the source site.', 'Textbooks'),
  portalBook('ncert-evs-5', 'Class 5 Environmental Studies — NCERT', 5, 'EVS', 'en', 'NCERT',
    ncert, 'Official NCERT textbook portal for primary environmental studies.', 'Textbooks'),
  portalBook('ncert-hindi-1', 'Class 1 Hindi — NCERT', 1, 'Hindi', 'hi', 'NCERT',
    ncert, 'Official NCERT textbook portal. Select the class and language on the source site.', 'Textbooks'),
  portalBook('epathshala-primary', 'ePathshala Primary eResources', 1, 'Textbooks', 'multi', 'NCERT',
    epathshala, 'Official NCERT digital resources including e-books and learning materials.', 'Textbooks'),
  ...([1, 2, 3, 4, 5] as const).map((grade) => portalBook(
    `ktbs-primary-${grade}`, `Class ${grade} Textbooks — Karnataka (KTBS)`, grade, 'Kannada', 'multi', 'KTBS',
    ktbs, 'Official Karnataka Textbook Society portal for school textbooks.', 'Textbooks',
  )),
];

export function coverFallback(book: Pick<LibraryBook, 'title' | 'source' | 'subject'>) {
  const colors: Record<string, string> = {
    StoryWeaver: '#fde68a',
    NCERT: '#bfdbfe',
    KTBS: '#a7f3d0',
    'Project Gutenberg': '#ddd6fe',
    'Open Library': '#fed7aa',
    'VidyaSetu Local': '#bbf7d0',
  };
  const background = colors[book.source] || '#e6f4ee';
  const safeTitle = book.title.replace(/[<>&"']/g, '').slice(0, 42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="420" viewBox="0 0 320 420"><rect width="320" height="420" rx="20" fill="${background}"/><rect x="22" y="22" width="276" height="376" rx="14" fill="#ffffff" fill-opacity=".72"/><text x="160" y="105" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#064e3b">${book.source}</text><text x="160" y="184" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#17352f">${safeTitle.slice(0, 20)}</text><text x="160" y="214" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#17352f">${safeTitle.slice(20)}</text><text x="160" y="340" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#65766f">${book.subject}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
