export type Locale = 'en' | 'kn' | 'hi'
export type LanguageTag = 'English' | 'Kannada' | 'Hindi' | 'Bilingual'
export type Role = 'student' | 'teacher' | 'admin' | 'officer'
export type Subject = 'Mathematics' | 'EVS' | 'English' | 'Kannada' | 'Hindi'

export interface QuizQuestion {
  prompt: Record<Locale, string>
  options: Record<Locale, string[]>
  answer: number
}

export interface Lesson {
  id: string
  grade: number
  subject: Subject
  language: LanguageTag
  emoji: string
  title: Record<Locale, string>
  summary: Record<Locale, string>
  body: Record<Locale, string>
  questions: QuizQuestion[]
}

export interface Resource {
  id: string
  title: string
  grade: number
  subject: Subject
  language: LanguageTag
  fileName: string
  fileSize: number
  status: 'pending' | 'approved' | 'rejected'
  teacherPick: boolean
  uploadedAt: string
}
