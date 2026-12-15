export type Lang = 'en' | 'kn' | 'hi';
export type ContentLanguage = 'en' | 'kn' | 'hi' | 'bilingual';
export type Role = 'student' | 'teacher' | 'school_admin' | 'education_officer';
export type Subject = 'Mathematics' | 'EVS' | 'English' | 'Kannada' | 'Hindi';
export type ActivityType = 'Match' | 'Math Lab' | 'Story';

export interface LocalizedText {
  en: string;
  kn: string;
  hi: string;
}

export interface QuizQuestion {
  visualEmoji: string;
  question: LocalizedText;
  options: {
    en: string[];
    kn: string[];
    hi: string[];
  };
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LessonPage {
  heading: LocalizedText;
  body: LocalizedText;
  highlightTip: LocalizedText;
  visualScene: 'counting' | 'animals' | 'plants' | 'water' | 'alphabet_kn' | 'alphabet_hi' | 'shapes' | 'fractions' | 'story_tree' | 'solar_village';
}

export interface Lesson {
  id: number;
  title: LocalizedText;
  description: LocalizedText;
  grade: 1 | 2 | 3 | 4 | 5;
  subject: Subject;
  language: ContentLanguage;
  type: ActivityType;
  sizeKb: number;
  status: 'pending' | 'approved' | 'rejected';
  teacherPick: boolean;
  authorName: string;
  authorVerified: boolean;
  schoolName: string;
  attachmentName?: string;
  attachmentSizeKb?: number;
  linkedMatchDeckId?: string;
  linkedMathTopic?: 'addition' | 'subtraction' | 'multiplication';
  pages: LessonPage[];
  quiz: QuizQuestion[];
  createdAt: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  schoolName: string;
  subject: Subject;
  verified: boolean;
  uploadsCount: number;
}

export interface SchoolTelemetry {
  id: string;
  name: string;
  udise: string;
  block: string;
  activeLearners: number;
  offlinePacksSaved: number;
  completionRate: number;
  regionalLanguagePct: number;
}

export interface LessonScoreRecord {
  score: number;
  total: number;
  completedAt: string;
}

export interface BadgeMilestone {
  id: string;
  minStars: number;
  icon: string;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface PrimaryStore {
  language: Lang;
  theme: 'light' | 'dark';
  role: Role;
  stars: number;
  streak: number;
  savedIds: number[];
  completedMatchDecks: string[];
  solvedMathIds: string[];
  scores: Record<number, LessonScoreRecord>;
  uploads: Lesson[];
  teacherPickOverrides: Record<number, boolean>;
  teachers: TeacherProfile[];
}

export interface MatchPairItem {
  id: string;
  leftVisual: string;
  leftSubLabel?: LocalizedText;
  spokenText: LocalizedText;
  rightWord: LocalizedText;
  rightSubHint?: string;
}

export interface MatchDeck {
  id: string;
  gradeTag: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  mode: 'picture-to-word' | 'regional-to-english' | 'alphabet';
  items: MatchPairItem[];
}

export interface MathProblem {
  id: string;
  grade: 1 | 2 | 3 | 4 | 5;
  topic: 'addition' | 'subtraction' | 'multiplication';
  a: number;
  b: number;
  op: '+' | '-' | '×';
  answer: number;
  options: number[];
  prompt: LocalizedText;
  stepExplanation: LocalizedText;
}
