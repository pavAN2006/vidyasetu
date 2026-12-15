export type UiLanguage = 'en' | 'kn' | 'hi';
export type ContentLanguage = 'en' | 'kn' | 'hi';
export type GradeLevel = 'Class 1' | 'Class 2' | 'Class 3' | 'Class 4' | 'Class 5';
export type SubjectType = 'Mathematics' | 'EVS' | 'English' | 'Kannada' | 'Hindi';
export type UserRole = 'student' | 'teacher' | 'admin' | 'officer';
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

export interface QuestionItem {
  id: string;
  question: string;
  grade: GradeLevel;
  subjectLabel: string;
  status: QaStatus;
  answerText?: string;
  createdAt: string;
}

export type UploadStatus = 'queued_offline' | 'pending_review' | 'approved' | 'rejected';

export interface UploadItem {
  id: string;
  title: string;
  grade: GradeLevel;
  subject: SubjectType;
  language: ContentLanguage;
  authorName: string;
  fileName: string;
  sizeKb: number;
  activityType: 'counting' | 'match' | 'reading';
  prompt: string;
  lessonText: string;
  correctAnswer: string;
  status: UploadStatus;
  isTeacherPick: boolean;
  queuedAction: 'approve' | 'reject' | null;
  lessonData: LessonItem;
}

export interface ClusterAnalytics {
  activeLearners: number;
  schoolsSynced: number;
  classStats: Record<GradeLevel, { started: number; completed: number }>;
  languageOpens: Record<ContentLanguage, number>;
}

export interface VidyaSetuState {
  language: UiLanguage;
  theme: ThemeMode;
  isOffline: boolean;
  activeRole: UserRole;
  activeStudentTab: StudentTab;
  selectedClass: GradeLevel;
  stars: number;
  streakDays: number;
  continueStep: number;
  continueLessonId: string;
  lessons: LessonItem[];
  savedOfflineIds: string[];
  completedLessonIds: string[];
  questions: QuestionItem[];
  uploads: UploadItem[];
  analytics: ClusterAnalytics;
  toastMessage: string | null;
}
