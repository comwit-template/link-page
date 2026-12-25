/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { SiteContent } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 명함 내용. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  /** 앞면, 연락처, 카드, 사진까지 화면에 나오는 모든 것. */
  content: text('content', { mode: 'json' }).$type<SiteContent>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 약속을 잡고 싶은 사람이 남긴 쪽지. 개인정보라서 지울 때는 행을 완전히 지운다. */
export const meetings = sqliteTable(
  'meetings',
  {
    id: text('id').primaryKey(),
    /** 어느 앞면을 받고 남겼는지. 예: 일로 만난 사람 */
    faceLabel: text('face_label').notNull(),
    /** 남길 때 고른 방법과 요일. 나중에 내용을 고쳐도 그대로 남는다. */
    mode: text('mode').notNull(),
    day: integer('day'),
    name: text('name').notNull(),
    contact: text('contact').notNull(),
    memo: text('memo').notNull(),
    answered: integer('answered', { mode: 'boolean' }).notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('meetings_answered_idx').on(t.answered, t.createdAt),
    index('meetings_created_idx').on(t.createdAt),
  ],
)
