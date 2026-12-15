import { relations } from 'drizzle-orm';
import { boolean, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const schools = pgTable('schools', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  udiseCode: text('udise_code').notNull().unique(),
  district: text('district').notNull(),
  state: text('state').notNull(),
  studentCount: integer('student_count').default(0).notNull(),
  teacherCount: integer('teacher_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name').notNull(),
  phone: text('phone').default('').notNull(),
  role: text('role').default('student').notNull(), // 'student' | 'teacher' | 'school_admin' | 'super_admin'
  schoolId: integer('school_id').references(() => schools.id),
  classGrade: text('class_grade').default('Class 8').notNull(),
  preferredLanguage: text('preferred_language').default('en').notNull(), // 'en'
  verifiedTeacher: boolean('verified_teacher').default(false).notNull(),
  contributionPoints: integer('contribution_points').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  kind: text('kind').notNull(), // 'class' | 'subject'
  code: text('code').notNull().unique(),
  nameEn: text('name_en').notNull(),
  iconName: text('icon_name').default('BookOpen').notNull(),
  sortOrder: integer('sort_order').default(1).notNull(),
});

export const resources = pgTable('resources', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  classGrade: text('class_grade').notNull(), // 'Class 6' .. 'Class 10'
  subject: text('subject').notNull(), // 'Mathematics', 'Science', etc.
  language: text('language').default('en').notNull(), // 'en'
  resourceType: text('resource_type').notNull(), // 'textbook' | 'worksheet' | 'question_paper' | 'notes' | 'video' | 'audio'
  authorName: text('author_name').notNull(),
  uploaderUid: text('uploader_uid').notNull(),
  schoolId: integer('school_id').references(() => schools.id),
  license: text('license').default('CC BY-SA 4.0 (Open Gov Ed)').notNull(),
  tagsCsv: text('tags_csv').default('').notNull(),
  status: text('status').default('approved').notNull(), // 'pending' | 'approved' | 'rejected'
  reviewerComment: text('reviewer_comment').default('').notNull(),
  reviewedByUid: text('reviewed_by_uid').default('').notNull(),
  isTeacherPick: boolean('is_teacher_pick').default(false).notNull(),
  viewsCount: integer('views_count').default(0).notNull(),
  downloadsCount: integer('downloads_count').default(0).notNull(),
  fileSizeKb: integer('file_size_kb').default(120).notNull(),
  pageCount: integer('page_count').default(8).notNull(),
  contentBody: text('content_body').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const resourceFiles = pgTable('resource_files', {
  id: serial('id').primaryKey(),
  resourceId: integer('resource_id')
    .references(() => resources.id)
    .notNull(),
  fileName: text('file_name').notNull(),
  fileUrl: text('file_url').notNull(),
  mimeType: text('mime_type').default('application/pdf').notNull(),
  fileSizeKb: integer('file_size_kb').default(120).notNull(),
  scanStatus: text('scan_status').default('clean').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const tags = pgTable('tags', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  labelEn: text('label_en').notNull(),
});

export const collections = pgTable('collections', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  creatorUid: text('creator_uid').notNull(),
  creatorName: text('creator_name').notNull(),
  classGrade: text('class_grade').notNull(),
  subject: text('subject').notNull(),
  resourceIdsCsv: text('resource_ids_csv').default('').notNull(),
  isPublic: boolean('is_public').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const bookmarks = pgTable('bookmarks', {
  id: serial('id').primaryKey(),
  userUid: text('user_uid').notNull(),
  resourceId: integer('resource_id')
    .references(() => resources.id)
    .notNull(),
  lastPageRead: integer('last_page_read').default(1).notNull(),
  progressPercent: integer('progress_percent').default(15).notNull(),
  savedOffline: boolean('saved_offline').default(false).notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const questions = pgTable('questions', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  classGrade: text('class_grade').notNull(),
  subject: text('subject').notNull(),
  language: text('language').default('en').notNull(),
  authorUid: text('author_uid').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').default('student').notNull(),
  isBestPractice: boolean('is_best_practice').default(false).notNull(),
  attachmentTitle: text('attachment_title').default('').notNull(),
  upvotesCount: integer('upvotes_count').default(0).notNull(),
  answersCount: integer('answers_count').default(0).notNull(),
  resolved: boolean('resolved').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const answers = pgTable('answers', {
  id: serial('id').primaryKey(),
  questionId: integer('question_id')
    .references(() => questions.id)
    .notNull(),
  body: text('body').notNull(),
  authorUid: text('author_uid').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').default('teacher').notNull(),
  verifiedTeacher: boolean('verified_teacher').default(false).notNull(),
  isBestAnswer: boolean('is_best_answer').default(false).notNull(),
  helpfulCount: integer('helpful_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const votes = pgTable('votes', {
  id: serial('id').primaryKey(),
  userUid: text('user_uid').notNull(),
  targetType: text('target_type').notNull(), // 'question' | 'answer'
  targetId: integer('target_id').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const reports = pgTable('reports', {
  id: serial('id').primaryKey(),
  reporterUid: text('reporter_uid').notNull(),
  reporterName: text('reporter_name').notNull(),
  targetType: text('target_type').notNull(), // 'resource' | 'question' | 'answer'
  targetId: integer('target_id').notNull(),
  targetTitle: text('target_title').notNull(),
  reason: text('reason').notNull(),
  status: text('status').default('open').notNull(), // 'open' | 'resolved' | 'dismissed'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const moderationActions = pgTable('moderation_actions', {
  id: serial('id').primaryKey(),
  actorUid: text('actor_uid').notNull(),
  actorName: text('actor_name').notNull(),
  actionType: text('action_type').notNull(), // 'approve_resource' | 'reject_resource' | 'resolve_report' | 'verify_teacher'
  targetType: text('target_type').notNull(),
  targetId: integer('target_id').notNull(),
  notes: text('notes').default('').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userUid: text('user_uid').notNull(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  kind: text('kind').default('info').notNull(),
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const schoolsRelations = relations(schools, ({ many }) => ({
  users: many(users),
  resources: many(resources),
}));

export const usersRelations = relations(users, ({ one }) => ({
  school: one(schools, {
    fields: [users.schoolId],
    references: [schools.id],
  }),
}));

export const resourcesRelations = relations(resources, ({ one, many }) => ({
  school: one(schools, {
    fields: [resources.schoolId],
    references: [schools.id],
  }),
  files: many(resourceFiles),
  bookmarks: many(bookmarks),
}));

export const resourceFilesRelations = relations(resourceFiles, ({ one }) => ({
  resource: one(resources, {
    fields: [resourceFiles.resourceId],
    references: [resources.id],
  }),
}));

export const bookmarksRelations = relations(bookmarks, ({ one }) => ({
  resource: one(resources, {
    fields: [bookmarks.resourceId],
    references: [resources.id],
  }),
}));

export const questionsRelations = relations(questions, ({ many }) => ({
  answers: many(answers),
}));

export const answersRelations = relations(answers, ({ one }) => ({
  question: one(questions, {
    fields: [answers.questionId],
    references: [questions.id],
  }),
}));
