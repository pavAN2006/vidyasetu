import { useEffect, useMemo, useState } from 'react';
import { Bookmark, BookOpen, ExternalLink, Headphones, Sparkles } from 'lucide-react';
import type { Lesson, AppLanguage } from '../store/VidyaSetuContext.tsx';
import {
  coverFallback,
  CURATED_LIBRARY_BOOKS,
  type LibraryBook,
  type LibraryBookmark,
  type LibraryCategory,
  type LibraryLanguage,
} from '../data/libraryCatalog.ts';
import { getCachedLibraryBooks, searchLibraryBooks } from '../services/libraryApi.ts';
import {
  addGeminiKeyChangeListener,
  askAiLibrarian,
  createBookPreview,
  explainSimply,
  generateQuiz,
  checkGeminiAvailability,
  getGeminiAvailability,
  localizedGeminiError,
  type BookPreview,
  type BookQuizQuestion,
} from '../services/geminiService.ts';

type CategoryFilter = 'All' | LibraryCategory;

const words = {
  en: {
    title: 'Digital Library', subtitle: 'Official open books and lessons that work offline.',
    search: 'Search books, authors, or subjects', allClasses: 'All classes', allCategories: 'All categories',
    allLanguages: 'All languages', textbook: 'Textbooks', stories: 'Storybooks', offline: 'Offline-Ready (<100 KB)',
    web: 'Web Books', explore: 'Explore Free Web Books', source: 'Source', readWeb: 'Read Book Online ↗',
    readOffline: 'Read Now (Offline)', domain: 'Official destination', author: 'Author / Publisher',
    grade: 'Class / Level', language: 'Language', bookmark: 'Bookmark / Save to Offline Vault',
    removeBookmark: 'Remove from Offline Vault', notes: 'Your notes (optional)', listen: 'Listen to Summary',
    ai: 'AI Book Preview & Quiz', aiRequired: 'Switch to Synced + add Gemini API key',
    explain: 'Explain Simply', generateQuiz: 'Generate 2-Question Quiz', askLibrarian: 'Ask AI Librarian',
    librarianLoading: 'Finding a helpful direction…', aiReady: 'Gemini ready', quizDone: 'Great work! You earned a star.',
    geminiUnavailable: 'Gemini is unavailable. Your saved books and local lessons still work offline.',
    loading: 'Searching trusted open-book catalogs…', networkError: 'Some catalogs could not be reached. Showing cached books where available.',
    noResults: 'No books match these filters.', cached: 'Showing saved search results while offline.',
    aiLoading: 'Preparing a short preview and quiz…', summary: 'About this book', close: 'Close',
    class: 'Class', saved: 'Saved to your Offline Vault', localAccess: 'Read Offline', webAccess: 'Web Access ↗',
    children: 'Free children’s books', sourceLabel: 'Verified source', tryAgain: 'Try again.',
  },
  kn: {
    title: 'ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ', subtitle: 'ಅಧಿಕೃತ ಮುಕ್ತ ಪುಸ್ತಕಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪಾಠಗಳು.',
    search: 'ಪುಸ್ತಕ, ಲೇಖಕ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ', allClasses: 'ಎಲ್ಲಾ ತರಗತಿಗಳು', allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    allLanguages: 'ಎಲ್ಲಾ ಭಾಷೆಗಳು', textbook: 'ಪಠ್ಯಪುಸ್ತಕಗಳು', stories: 'ಕಥೆಗಳು', offline: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ (<100 KB)',
    web: 'ವೆಬ್ ಪುಸ್ತಕಗಳು', explore: 'ಉಚಿತ ವೆಬ್ ಪುಸ್ತಕಗಳನ್ನು ಅನ್ವೇಷಿಸಿ', source: 'ಮೂಲ', readWeb: 'ಅಧಿಕೃತ ತಾಣದಲ್ಲಿ ಓದಿ ↗',
    readOffline: 'ಈಗ ಓದಿ (ಆಫ್‌ಲೈನ್)', domain: 'ಅಧಿಕೃತ ತಾಣ', author: 'ಲೇಖಕ / ಪ್ರಕಾಶಕರು',
    grade: 'ತರಗತಿ / ಹಂತ', language: 'ಭಾಷೆ', bookmark: 'ಆಫ್‌ಲೈನ್ ಕೋಶಕ್ಕೆ ಉಳಿಸಿ',
    removeBookmark: 'ಆಫ್‌ಲೈನ್ ಕೋಶದಿಂದ ತೆಗೆದುಹಾಕಿ', notes: 'ನಿಮ್ಮ ಟಿಪ್ಪಣಿಗಳು (ಐಚ್ಛಿಕ)', listen: 'ಸಾರಾಂಶ ಕೇಳಿ',
    ai: 'AI ಪುಸ್ತಕ ಮುನ್ನೋಟ ಮತ್ತು ಕ್ವಿಜ್', aiRequired: 'ಸಿಂಕ್ ಮಾಡಿ + Gemini API ಕೀ ಸೇರಿಸಿ',
    explain: 'ಸರಳವಾಗಿ ವಿವರಿಸಿ', generateQuiz: '2 ಪ್ರಶ್ನೆಗಳ ಕ್ವಿಜ್ ರಚಿಸಿ', askLibrarian: 'AI ಗ್ರಂಥಪಾಲಕರನ್ನು ಕೇಳಿ',
    librarianLoading: 'ಸೂಕ್ತ ಪುಸ್ತಕ ಹುಡುಕಲಾಗುತ್ತಿದೆ…', aiReady: 'Gemini ಸಿದ್ಧ', quizDone: 'ಚೆನ್ನಾಗಿದೆ! ಒಂದು ನಕ್ಷತ್ರ ಗಳಿಸಿದ್ದೀರಿ.',
    geminiUnavailable: 'Gemini ಲಭ್ಯವಿಲ್ಲ. ಉಳಿಸಿದ ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಪಾಠಗಳು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿಯೂ ಕೆಲಸ ಮಾಡುತ್ತವೆ.',
    loading: 'ಮುಕ್ತ ಪುಸ್ತಕಗಳ ಪಟ್ಟಿಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…', networkError: 'ಕೆಲವು ಪಟ್ಟಿಗಳನ್ನು ತಲುಪಲಾಗಲಿಲ್ಲ. ಲಭ್ಯವಿರುವ ಸಂಗ್ರಹಿತ ಪುಸ್ತಕಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    noResults: 'ಈ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಪುಸ್ತಕಗಳಿಲ್ಲ.', cached: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿದ ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು.',
    aiLoading: 'ಮುನ್ನೋಟ ಮತ್ತು ಕ್ವಿಜ್ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…', summary: 'ಪುಸ್ತಕದ ಬಗ್ಗೆ', close: 'ಮುಚ್ಚಿ',
    class: 'ತರಗತಿ', saved: 'ಆಫ್‌ಲೈನ್ ಕೋಶಕ್ಕೆ ಉಳಿಸಲಾಗಿದೆ', localAccess: 'ಆಫ್‌ಲೈನ್ ಓದಿ', webAccess: 'ವೆಬ್ ಪ್ರವೇಶ ↗',
    children: 'ಮಕ್ಕಳ ಉಚಿತ ಪುಸ್ತಕಗಳು', sourceLabel: 'ಪರಿಶೀಲಿಸಿದ ಮೂಲ', tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  },
  hi: {
    title: 'डिजिटल पुस्तकालय', subtitle: 'आधिकारिक मुक्त पुस्तकें और ऑफ़लाइन पाठ.',
    search: 'पुस्तक, लेखक या विषय खोजें', allClasses: 'सभी कक्षाएँ', allCategories: 'सभी श्रेणियाँ',
    allLanguages: 'सभी भाषाएँ', textbook: 'पाठ्यपुस्तकें', stories: 'कहानी-पुस्तकें', offline: 'ऑफ़लाइन तैयार (<100 KB)',
    web: 'वेब पुस्तकें', explore: 'मुफ़्त वेब पुस्तकें खोजें', source: 'स्रोत', readWeb: 'आधिकारिक साइट पर पढ़ें ↗',
    readOffline: 'अभी पढ़ें (ऑफ़लाइन)', domain: 'आधिकारिक वेबसाइट', author: 'लेखक / प्रकाशक',
    grade: 'कक्षा / स्तर', language: 'भाषा', bookmark: 'ऑफ़लाइन वॉल्ट में सहेजें',
    removeBookmark: 'ऑफ़लाइन वॉल्ट से हटाएँ', notes: 'आपके नोट्स (वैकल्पिक)', listen: 'सारांश सुनें',
    ai: 'AI पुस्तक पूर्वावलोकन और क्विज़', aiRequired: 'सिंक करें + Gemini API कुंजी जोड़ें',
    explain: 'सरल भाषा में समझें', generateQuiz: '2 प्रश्नों की क्विज़ बनाएँ', askLibrarian: 'AI लाइब्रेरियन से पूछें',
    librarianLoading: 'उपयोगी सुझाव खोज रहे हैं…', aiReady: 'Gemini तैयार', quizDone: 'बहुत बढ़िया! आपने एक सितारा कमाया।',
    geminiUnavailable: 'Gemini उपलब्ध नहीं है। आपकी सहेजी पुस्तकें और स्थानीय पाठ ऑफ़लाइन भी काम करते हैं।',
    loading: 'मुक्त पुस्तक सूचियाँ खोजी जा रही हैं…', networkError: 'कुछ सूचियाँ उपलब्ध नहीं थीं। कैश की गई पुस्तकें दिखाई जा रही हैं।',
    noResults: 'इन फ़िल्टरों से कोई पुस्तक नहीं मिली।', cached: 'ऑफ़लाइन सहेजे गए खोज परिणाम दिखाए जा रहे हैं।',
    aiLoading: 'पूर्वावलोकन और क्विज़ तैयार हो रहे हैं…', summary: 'इस पुस्तक के बारे में', close: 'बंद करें',
    class: 'कक्षा', saved: 'ऑफ़लाइन वॉल्ट में सहेजा गया', localAccess: 'ऑफ़लाइन पढ़ें', webAccess: 'वेब पहुँच ↗',
    children: 'मुफ़्त बाल पुस्तकें', sourceLabel: 'सत्यापित स्रोत', tryAgain: 'फिर से कोशिश करें।',
  },
} as const;

function languageName(language: LibraryLanguage, lang: AppLanguage) {
  if (language === 'kn') return 'ಕನ್ನಡ';
  if (language === 'hi') return 'हिन्दी';
  if (language === 'multi') return lang === 'kn' ? 'ಬಹುಭಾಷೆ' : lang === 'hi' ? 'बहुभाषी' : 'Multiple';
  return 'English';
}

function destinationDomain(readUrl: string) {
  try {
    const url = new URL(readUrl);
    return url.protocol === 'https:' ? url.hostname : 'Invalid destination';
  } catch {
    return 'Invalid destination';
  }
}

function makeLocalBooks(lessons: Lesson[], lang: AppLanguage): LibraryBook[] {
  return lessons.filter(lesson => lesson.status === 'approved' && lesson.sizeKb < 100).map(lesson => ({
    id: `vidyasetu-local-${lesson.id}`,
    title: lesson.title[lang],
    author: 'VidyaSetu Learning Team',
    grade: lesson.grade,
    subject: lesson.subject,
    language: lesson.language === 'bilingual' ? 'multi' : lesson.language,
    source: 'VidyaSetu Local',
    category: 'Offline-Ready',
    summary: lesson.description[lang],
    access: 'offline',
    localLessonId: lesson.id,
  }));
}

export function LibraryView({
  lang, isOffline, lessons, bookmarks, onSaveBookmark, onRemoveBookmark, onReadLesson,
  onAwardStar,
}: {
  lang: AppLanguage;
  isOffline: boolean;
  lessons: Lesson[];
  bookmarks: LibraryBookmark[];
  onSaveBookmark: (bookmark: LibraryBookmark) => void;
  onRemoveBookmark: (id: string) => void;
  onReadLesson: (lessonId: number) => void;
  onAwardStar: () => void;
}) {
  const text = words[lang];
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [grade, setGrade] = useState('all');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [language, setLanguage] = useState<LibraryLanguage | 'all'>('all');
  const [remoteBooks, setRemoteBooks] = useState<LibraryBook[]>(() => getCachedLibraryBooks());
  const [loading, setLoading] = useState(false);
  const [hadNetworkError, setHadNetworkError] = useState(false);
  const [showCached, setShowCached] = useState(false);
  const [selected, setSelected] = useState<LibraryBook | null>(null);
  const [notes, setNotes] = useState('');
  const [aiAvailability, setAiAvailability] = useState<'checking' | 'ready' | 'unavailable'>(() => getGeminiAvailability().available ? 'ready' : 'unavailable');
  const [aiLoading, setAiLoading] = useState(false);
  const [preview, setPreview] = useState<BookPreview | null>(null);
  const [aiError, setAiError] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [librarianLoading, setLibrarianLoading] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [quiz, setQuiz] = useState<BookQuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizRewarded, setQuizRewarded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (isOffline) {
      setLoading(false);
      setRemoteBooks(getCachedLibraryBooks(debouncedSearch));
      setShowCached(getCachedLibraryBooks(debouncedSearch).length > 0);
      return;
    }
    if (!debouncedSearch) {
      setRemoteBooks(getCachedLibraryBooks());
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    searchLibraryBooks(debouncedSearch, controller.signal).then(result => {
      if (controller.signal.aborted) return;
      setRemoteBooks(result.books);
      setHadNetworkError(result.hadNetworkError);
      setShowCached(result.fromCache);
    }).catch(() => {
      if (!controller.signal.aborted) {
        setRemoteBooks(getCachedLibraryBooks(debouncedSearch));
        setHadNetworkError(true);
        setShowCached(getCachedLibraryBooks(debouncedSearch).length > 0);
      }
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [debouncedSearch, isOffline]);

  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      if (isOffline) {
        setAiAvailability(getGeminiAvailability().configured ? 'ready' : 'unavailable');
        return;
      }
      const result = await checkGeminiAvailability(controller.signal);
      if (!controller.signal.aborted) setAiAvailability(result.available ? 'ready' : 'unavailable');
    };
    void refresh();
    const removeListener = addGeminiKeyChangeListener(() => { void refresh(); });
    return () => { controller.abort(); removeListener(); };
  }, [isOffline]);

  const localBooks = useMemo(() => makeLocalBooks(lessons, lang), [lessons, lang]);
  const allBooks = useMemo(() => {
    const books = [...CURATED_LIBRARY_BOOKS, ...localBooks, ...remoteBooks];
    return books.filter((book, index) => books.findIndex(other => other.id === book.id) === index);
  }, [localBooks, remoteBooks]);
  const filteredBooks = useMemo(() => allBooks.filter(book =>
    (grade === 'all' || book.grade === Number(grade)) &&
    (category === 'All' || book.category === category) &&
    (language === 'all' || book.language === language || book.language === 'multi') &&
    (!search || `${book.title} ${book.author} ${book.subject} ${book.summary}`.toLocaleLowerCase().includes(search.toLocaleLowerCase())),
  ), [allBooks, category, grade, language, search]);
  const selectedBookmark = selected ? bookmarks.find(item => item.id === selected.id) : undefined;

  async function exploreFreeBooks() {
    if (isOffline) {
      setRemoteBooks(getCachedLibraryBooks());
      setShowCached(true);
      return;
    }
    setLoading(true);
    const result = await searchLibraryBooks(search);
    setRemoteBooks(result.books);
    setHadNetworkError(result.hadNetworkError);
    setShowCached(result.fromCache);
    setLoading(false);
  }

  function openDetails(book: LibraryBook) {
    setSelected(book);
    setNotes(bookmarks.find(item => item.id === book.id)?.notes || '');
    setPreview(null);
    setAiError('');
    setExplanation('');
    setQuiz([]);
    setQuizAnswers([]);
    setQuizRewarded(false);
  }

  function toggleBookmark(book: LibraryBook) {
    if (selectedBookmark) {
      onRemoveBookmark(selectedBookmark.id);
      setNotes('');
      return;
    }
    onSaveBookmark({ ...book, savedAt: new Date().toISOString(), notes });
  }

  async function listenToSummary(book: LibraryBook) {
    const speech = window.speechSynthesis;
    if (!speech) return;
    speech.cancel();
    const utterance = new SpeechSynthesisUtterance(`${book.title}. ${book.summary}`);
    utterance.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    speech.speak(utterance);
  }

  async function askLibrarian() {
    if (aiAvailability !== 'ready' && !isOffline) return;
    setLibrarianLoading(true);
    setAiError('');
    try {
      const result = await askAiLibrarian(search, lang, isOffline);
      setRecommendation(result.value.recommendation);
      const keywords = result.value.keywords.filter(Boolean).slice(0, 5).join(' ');
      if (keywords) setSearch(keywords);
    } catch (error) {
      setAiError(localizedGeminiError(error, lang));
    } finally {
      setLibrarianLoading(false);
    }
  }

  async function loadPreview(book: LibraryBook) {
    if (aiAvailability !== 'ready' && !isOffline) return;
    setAiLoading(true);
    setAiError('');
    setPreview(null);
    try {
      setPreview((await createBookPreview(book, lang, isOffline)).value);
    } catch (error) {
      setAiError(localizedGeminiError(error, lang));
    } finally {
      setAiLoading(false);
    }
  }

  async function explainBook(book: LibraryBook) {
    if (aiAvailability !== 'ready' && !isOffline) return;
    setAiLoading(true);
    setAiError('');
    try {
      setExplanation((await explainSimply(`${book.title}\n${book.summary}`, lang, book.grade || 3, isOffline)).value);
    } catch (error) {
      setAiError(localizedGeminiError(error, lang));
    } finally {
      setAiLoading(false);
    }
  }

  async function makeQuiz(book: LibraryBook) {
    if (aiAvailability !== 'ready' && !isOffline) return;
    setAiLoading(true);
    setAiError('');
    setQuiz([]);
    setQuizAnswers([]);
    setQuizRewarded(false);
    try {
      const result = await generateQuiz(`${book.title}\n${book.summary}`, lang, book.grade || 3, isOffline);
      setQuiz(result.value.slice(0, 2));
    } catch (error) {
      setAiError(localizedGeminiError(error, lang));
    } finally {
      setAiLoading(false);
    }
  }

  function answerQuiz(index: number, answer: number) {
    const next = [...quizAnswers];
    next[index] = answer;
    setQuizAnswers(next);
    if (!quizRewarded && next.length >= quiz.length && quiz.every((item, questionIndex) => next[questionIndex] === item.answerIndex)) {
      setQuizRewarded(true);
      onAwardStar();
    }
  }

  return (
    <section className="library-view">
      <div className="section-heading">
        <div><span>{text.sourceLabel}</span><h1>{text.title}</h1><p>{text.subtitle}</p></div>
      </div>
      <div className="library-controls">
        <div className="library-search-group">
          <label className="library-search"><BookOpen size={19}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder={text.search}/></label>
          <button className="secondary-btn library-ai-search" onClick={askLibrarian} disabled={librarianLoading || (!isOffline && aiAvailability !== 'ready')}><Sparkles size={16}/>{text.askLibrarian}</button>
        </div>
        <select aria-label={text.class} value={grade} onChange={event => setGrade(event.target.value)}>
          <option value="all">{text.allClasses}</option>{[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{text.class} {value}</option>)}
        </select>
        <select aria-label={text.allCategories} value={category} onChange={event => setCategory(event.target.value as CategoryFilter)}>
          <option value="All">{text.allCategories}</option><option value="Textbooks">{text.textbook}</option><option value="Storybooks">{text.stories}</option><option value="Offline-Ready">{text.offline}</option><option value="Web Books">{text.web}</option>
        </select>
        <select aria-label={text.language} value={language} onChange={event => setLanguage(event.target.value as LibraryLanguage | 'all')}>
          <option value="all">{text.allLanguages}</option><option value="en">English</option><option value="kn">ಕನ್ನಡ</option><option value="hi">हिन्दी</option>
        </select>
      </div>
      <div className="library-source-row">
        <p>{text.children}</p>
        <button className="secondary-btn" onClick={exploreFreeBooks} disabled={loading}>
          <ExternalLink size={16}/>{text.explore}
        </button>
      </div>
      {recommendation && <p className="library-message library-recommendation" role="status">{recommendation}</p>}
      {(isOffline || aiAvailability !== 'ready') && <p className="library-ai-status" role="status">{text.aiRequired}</p>}
      {librarianLoading && <p className="library-message" role="status">{text.librarianLoading}</p>}
      {aiError && !selected && <p className="library-message" role="alert">{aiError}</p>}
      {hadNetworkError && <p className="library-message" role="status">{text.networkError}</p>}
      {showCached && <p className="library-message" role="status">{text.cached}</p>}
      {loading && <div className="library-grid" aria-label={text.loading}>{Array.from({ length: 6 }, (_, index) => <div className="library-skeleton" key={index}/>)}</div>}
      <div className="library-grid">
        {filteredBooks.map(book => <button className="library-card" key={book.id} onClick={() => openDetails(book)}>
          <img src={book.coverUrl || coverFallback(book)} alt="" onError={event => { event.currentTarget.src = coverFallback(book); }}/>
          <div className="library-card-badges"><span className="library-card-source">{book.source}</span><span className="library-card-category">{book.category === 'Offline-Ready' ? text.offline : book.category}</span></div>
          <strong>{book.title}</strong>
          <small>{book.grade ? `${text.class} ${book.grade}` : text.web} · {languageName(book.language, lang)}</small>
          <span className={`library-access ${book.access}`}>{book.access === 'offline' ? text.localAccess : text.webAccess}</span>
        </button>)}
      </div>
      {!loading && filteredBooks.length === 0 && <div className="empty-state"><BookOpen size={34}/><p>{text.noResults}</p></div>}

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}>
        <section className="modal-panel wide library-detail" role="dialog" aria-modal="true" aria-label={selected.title}>
          <div className="modal-head"><h2>{selected.title}</h2><button className="icon-btn" onClick={() => setSelected(null)} aria-label={text.close}>×</button></div>
          <div className="library-detail-content">
            <img className="library-detail-cover" src={selected.coverUrl || coverFallback(selected)} alt=""/>
            <div className="library-detail-info">
              <div className="library-badges"><span>{selected.source}</span><span>{selected.category === 'Offline-Ready' ? text.offline : selected.category}</span><span>{languageName(selected.language, lang)}</span></div>
              <p><strong>{text.author}:</strong> {selected.author}</p>
              <p><strong>{text.grade}:</strong> {selected.grade ? `${text.class} ${selected.grade}` : text.web}</p>
              <p><strong>{text.summary}:</strong> {selected.summary}</p>
              {selected.readUrl && <p className="library-domain"><strong>{text.domain}:</strong> {destinationDomain(selected.readUrl)}</p>}
              <div className="library-detail-actions">
                {selected.access === 'offline' && selected.localLessonId
                  ? <button className="primary-btn" onClick={() => { onReadLesson(selected.localLessonId!); setSelected(null); }}><BookOpen size={17}/>{text.readOffline}</button>
                  : selected.readUrl && <a className="primary-btn" href={selected.readUrl} target="_blank" rel="noopener noreferrer">{text.readWeb} <ExternalLink size={16}/></a>}
                <button className="secondary-btn" onClick={() => toggleBookmark(selected)}><Bookmark size={16}/>{selectedBookmark ? text.removeBookmark : text.bookmark}</button>
                <button className="secondary-btn" onClick={() => listenToSummary(selected)}><Headphones size={16}/>{text.listen}</button>
                <button className="secondary-btn" disabled={(!isOffline && aiAvailability !== 'ready') || aiLoading} onClick={() => explainBook(selected)}><Sparkles size={16}/>{text.explain}</button>
                <button className="secondary-btn" disabled={(!isOffline && aiAvailability !== 'ready') || aiLoading} onClick={() => makeQuiz(selected)}><Sparkles size={16}/>{text.generateQuiz}</button>
                <button className="secondary-btn" disabled={(!isOffline && aiAvailability !== 'ready') || aiLoading} onClick={() => loadPreview(selected)}><Sparkles size={16}/>{text.ai}</button>
              </div>
              <label className="library-notes">{text.notes}<textarea rows={2} value={notes} onChange={event => {
                const value = event.target.value;
                setNotes(value);
                if (selectedBookmark) onSaveBookmark({ ...selectedBookmark, notes: value });
              }}/></label>
              {selectedBookmark && <p className="library-message" role="status">{text.saved}</p>}
              {(isOffline || aiAvailability !== 'ready') && <p className="library-ai-status" role="status">{text.aiRequired}</p>}
              {aiLoading && <p className="library-message" role="status">{text.aiLoading}</p>}
              {aiError && <p className="library-message" role="alert">{aiError}</p>}
              {explanation && <div className="library-preview"><h3>{text.explain}</h3><p>{explanation}</p></div>}
              {quiz.length > 0 && <div className="library-preview library-ai-quiz">
                <h3>{text.generateQuiz}</h3>
                {quiz.map((item, index) => <article key={`${index}-${item.question}`}>
                  <strong>{item.question}</strong>
                  <div className="quiz-options">{item.options.map((option, optionIndex) => <button key={option} className={quizAnswers[index] === optionIndex ? optionIndex === item.answerIndex ? 'correct' : 'wrong' : ''} onClick={() => answerQuiz(index, optionIndex)}>{option}</button>)}</div>
                  {quizAnswers[index] !== undefined && <small>{quizAnswers[index] === item.answerIndex ? item.explanation : text.tryAgain}</small>}
                </article>)}
                {quizRewarded && <p className="activity-status">{text.quizDone}</p>}
              </div>}
              {preview && <div className="library-preview">
                <h3>{text.ai}</h3><p>{preview.summary}</p>
                {preview.quiz.map((question, index) => <article key={`${index}-${question.question}`}><strong>{question.question}</strong><ol>{question.options.map(option => <li key={option}>{option}</li>)}</ol><small>{question.explanation}</small></article>)}
              </div>}
            </div>
          </div>
        </section>
      </div>}
    </section>
  );
}

export function SavedLibraryBookmarks({
  bookmarks, lang, onRemove, onReadLesson,
}: {
  bookmarks: LibraryBookmark[];
  lang: AppLanguage;
  onRemove: (id: string) => void;
  onReadLesson: (lessonId: number) => void;
}) {
  const text = words[lang];
  if (!bookmarks.length) return null;
  return <section className="saved-library-books">
    <div className="section-heading"><div><span>{text.offline}</span><h2>{text.title}</h2></div></div>
    <div className="library-grid">
      {bookmarks.map(book => <article className="library-card saved-library-card" key={book.id}>
        <img src={book.coverUrl || coverFallback(book)} alt=""/>
        <div className="library-card-badges"><span className="library-card-source">{book.source}</span><span className="library-card-category">{book.category === 'Offline-Ready' ? text.offline : book.category}</span></div><strong>{book.title}</strong>
        <small>{book.author} · {languageName(book.language, lang)}</small>
        <p>{book.summary}</p>
        {book.notes && <p>{book.notes}</p>}
        <div className="saved-book-actions">
          {book.access === 'web' && book.readUrl && <a className="secondary-btn" href={book.readUrl} target="_blank" rel="noopener noreferrer">{text.readWeb}</a>}
          {book.access === 'offline' && book.localLessonId && <button className="primary-btn" onClick={() => onReadLesson(book.localLessonId!)}>{text.readOffline}</button>}
          <button className="secondary-btn" onClick={() => onRemove(book.id)}>{text.removeBookmark}</button>
        </div>
      </article>)}
    </div>
  </section>;
}
