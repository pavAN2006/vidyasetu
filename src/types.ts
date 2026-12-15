export type UserRole = 'student' | 'teacher' | 'school_admin' | 'super_admin';
export type LanguageCode = 'en' | 'kn' | 'hi';

export type PrimarySubject =
  | 'Mathematics'
  | 'EVS'
  | 'English'
  | 'Kannada'
  | 'Hindi';

export interface SchoolItem {
  id: number;
  name: string;
  udiseCode: string;
  district: string;
  state: string;
  studentCount: number;
  teacherCount: number;
}

export interface UserProfile {
  id: number;
  uid: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  schoolId: number | null;
  classGrade: string;
  preferredLanguage: LanguageCode;
  verifiedTeacher: boolean;
  contributionPoints: number;
}

export interface CategoryItem {
  id: number;
  kind: 'class' | 'subject';
  code: string;
  nameEn: string;
  iconName: string;
  sortOrder: number;
}

export interface ResourcePageContent {
  page: number;
  heading: string;
  body: string;
  keyFormula?: string;
}

export interface ResourceItem {
  id: number;
  title: string;
  description: string;
  classGrade: string;
  subject: string;
  language: LanguageCode;
  resourceType: 'textbook' | 'worksheet' | 'question_paper' | 'notes' | 'video' | 'audio';
  authorName: string;
  uploaderUid: string;
  schoolId: number | null;
  license: string;
  tagsCsv: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewerComment: string;
  reviewedByUid: string;
  isTeacherPick: boolean;
  viewsCount: number;
  downloadsCount: number;
  fileSizeKb: number;
  pageCount: number;
  contentBody: string;
  createdAt: string;
}

export interface CollectionItem {
  id: number;
  title: string;
  description: string;
  creatorUid: string;
  creatorName: string;
  classGrade: string;
  subject: string;
  resourceIdsCsv: string;
  isPublic: boolean;
  createdAt: string;
}

export interface BookmarkItem {
  id: number;
  userUid: string;
  resourceId: number;
  lastPageRead: number;
  progressPercent: number;
  savedOffline: boolean;
  updatedAt: string;
}

export interface QuestionItem {
  id: number;
  title: string;
  body: string;
  classGrade: string;
  subject: string;
  language: LanguageCode;
  authorUid: string;
  authorName: string;
  authorRole: string;
  isBestPractice: boolean;
  attachmentTitle: string;
  upvotesCount: number;
  answersCount: number;
  resolved: boolean;
  createdAt: string;
}

export interface AnswerItem {
  id: number;
  questionId: number;
  body: string;
  authorUid: string;
  authorName: string;
  authorRole: string;
  verifiedTeacher: boolean;
  isBestAnswer: boolean;
  helpfulCount: number;
  createdAt: string;
}

export interface ReportItem {
  id: number;
  reporterUid: string;
  reporterName: string;
  targetType: 'resource' | 'question' | 'answer';
  targetId: number;
  targetTitle: string;
  reason: string;
  status: 'open' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface ModerationActionItem {
  id: number;
  actorUid: string;
  actorName: string;
  actionType: string;
  targetType: string;
  targetId: number;
  notes: string;
  createdAt: string;
}

export interface QuizQuestionItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ResourceAiSummary {
  bullets: string[];
  quiz: QuizQuestionItem[];
}
