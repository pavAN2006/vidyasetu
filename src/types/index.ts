export type Language = 'en' | 'kn' | 'hi';

export type Role = 'student' | 'teacher' | 'admin' | 'eo';

export type Grade = '1' | '2' | '3' | '4' | '5';

export type Subject = 'math' | 'evs' | 'english' | 'kannada' | 'hindi';

export type ActivityType = 'story' | 'matching' | 'math' | 'quiz';

export interface IContent {
  id: string;
  grade: Grade;
  subject: Subject;
  language: Language;
  title: string;
  subtitle?: string;
  type: ActivityType;
  content: any; // Detailed content depends on type
  thumbnail?: string;
  isApproved?: boolean;
  isFeatured?: boolean;
  authorId?: string;
  tags?: string[];
}

export interface IMatchGame {
  pairs: {
    id: string;
    left: { label: string; value: string; audio?: string; image?: string };
    right: { label: string; value: string; audio?: string; image?: string };
  }[];
}

export interface IMathGame {
  problems: {
    question: string;
    answer: number;
    explanation: string;
    visuals: any;
  }[];
}

export interface IStoryContent {
  pages: {
    text: string;
    image?: string;
    audio?: string;
  }[];
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  }[];
}

export interface UserProgress {
  completedLessonIds: string[];
  stars: number;
  vaultedLessonIds: string[];
  language: Language;
  theme: 'light' | 'dark';
}

export interface AppState {
  user: {
    role: Role;
    id: string;
    name: string;
  };
  content: IContent[];
  pendingUploads: IContent[];
  progress: UserProgress;
}
