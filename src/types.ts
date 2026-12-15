export type UiLanguage = 'en' | 'kn' | 'hi';
export type ContentLanguage = 'en' | 'kn' | 'hi';
export type GradeLevel = 'Class 1' | 'Class 2' | 'Class 3' | 'Class 4' | 'Class 5';
export type SubjectType = 'Mathematics' | 'EVS' | 'English' | 'Kannada' | 'Hindi';
export type UserRole = 'student' | 'teacher' | 'school_admin' | 'education_officer';
export type ThemeMode = 'light' | 'dark';
export type StudentTab = 'learn' | 'activities' | 'vault' | 'qa';
export type ActiveActivityGame = 'hub' | 'tap_match' | 'math_lab';

export type LessonVisualType =
  | 'mangoes'
  | 'shapes'
  | 'family'
  | 'colors'
  | 'leaves'
  | 'plants'
  | 'water_cycle'
  | 'save_water'
  | 'roti_fractions'
  | 'book';

export interface LessonQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface LessonItem {
  id: string;
  lessonCode: string;
  slug: string;
  title: string;
  objective: string;
  grade: GradeLevel;
  subject: SubjectType;
  language: ContentLanguage;
  sizeKb: number;
  authorName: string;
  isTeacherPick?: boolean;
  sectionHeading: string;
  bodyText: string;
  visualType: LessonVisualType;
  visualItems?: Array<{ label: string; subLabel?: string }>;
  summaryText: string;
  quiz: LessonQuizQuestion[];
  completionRewardText: string;
}

export type QaStatus = 'answered' | 'waiting' | 'queued';

export interface QaQuestion {
  id: string;
  question: string;
  grade: GradeLevel;
  subjectLabel: string;
  status: QaStatus;
  answerText?: string;
  createdAt: string;
}

export interface AdminPendingUpload {
  id: string;
  title: string;
  grade: GradeLevel;
  subject: SubjectType;
  language: ContentLanguage;
  authorName: string;
  sizeKb: number;
  isTeacherPick: boolean;
  queuedAction: 'approve' | 'reject' | null;
  lessonData: LessonItem;
}

export interface VidyaSetuState {
  uiLanguage: UiLanguage;
  themeMode: ThemeMode;
  isOffline: boolean;
  activeRole: UserRole;
  studentTab: StudentTab;
  selectedClass: GradeLevel;
  stars: number;
  streakDays: number;
  continueStep: number;
  continueLessonId: string;
  lessons: LessonItem[];
  savedLessonIds: string[];
  completedLessonIds: string[];
  qaQuestions: QaQuestion[];
  pendingUploads: AdminPendingUpload[];
  completedGames: string[];
}
