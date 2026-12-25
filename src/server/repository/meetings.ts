import 'server-only'
import { count, desc, eq, gte, lt } from 'drizzle-orm'
import { getDb } from '@/server/db'
import { meetings } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Meeting = typeof meetings.$inferSelect
export type NewMeeting = Pick<Meeting, 'faceLabel' | 'mode' | 'day' | 'name' | 'contact' | 'memo'>

/** 최근에 남긴 순서. */
async function findAll(
  { answered }: { answered: boolean | null },
  { page, limit }: PageRequest,
): Promise<Pageable<Meeting>> {
  const db = await getDb()
  const where = answered === null ? undefined : eq(meetings.answered, answered)
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(meetings)
      .where(where)
      .orderBy(desc(meetings.createdAt), desc(meetings.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(meetings).where(where),
  ])
  return toPage(items, total, { page, limit })
}

/** 장난으로 몰아 보내는 것을 막을 때 센다. */
async function countSince(since: Date): Promise<number> {
  const db = await getDb()
  const [{ total }] = await db
    .select({ total: count() })
    .from(meetings)
    .where(gte(meetings.createdAt, since))
  return total
}

async function create(meeting: NewMeeting): Promise<void> {
  const db = await getDb()
  const now = new Date()
  await db
    .insert(meetings)
    .values({ id: uuid(), ...meeting, answered: false, consentedAt: now, createdAt: now })
}

async function setAnswered(id: string, answered: boolean): Promise<void> {
  const db = await getDb()
  await db.update(meetings).set({ answered }).where(eq(meetings.id, id))
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(meetings).where(eq(meetings.id, id))
}

async function removeBefore(date: Date): Promise<void> {
  const db = await getDb()
  await db.delete(meetings).where(lt(meetings.createdAt, date))
}

export const meetingRepository = { findAll, countSince, create, setAnswered, remove, removeBefore }
