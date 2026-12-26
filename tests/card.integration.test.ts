import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { MeetingInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: true }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
  getAdminServerSession: async () => (context.admin ? { user: { role: 'admin', banned: false } } : null),
}))
vi.mock('@/server/storage', () => ({ createPresignedUploadUrl: vi.fn() }))

import { GET } from '@/app/(app)/[slug]/contact.vcf/route'
import { sampleData } from '@/lib/sample-site'
import { meetingRepository, siteRepository } from '@/server/repository'
import { media } from '@/services/admin/api/media'
import { meeting as adminMeeting } from '@/services/admin/api/meeting'
import { site as adminSite } from '@/services/admin/api/site'
import { card } from '@/services/app/api/card'
import { hand } from '@/services/app/api/hand'
import { meeting } from '@/services/app/api/meeting'

const { content } = sampleData
const faceWith = content.faces.find(({ cards }) => cards.some(({ kind, on }) => kind === 'meet' && on))!
const openDay = content.meet.days.indexOf(true)
const shutDay = content.meet.days.indexOf(false)
const input: MeetingInput = {
  slug: faceWith.slug, mode: 0, day: openDay, name: '한지우', contact: 'jiwoo@example.test', memo: '창가를 보여 드리고 싶어요', agreed: true,
}
const page = { page: 1, limit: 30 }
const list = (answered: boolean | null = null) => adminMeeting.findAll({ answered }, page)
let close: () => void
beforeEach(async () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-10T03:00:00Z') })
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(content)
})
afterEach(() => {
  close()
  vi.useRealTimers()
})

it('쪽지를 남기면 관리자에 고른 방법과 요일이 보이고, 답했다고 표시하고 지울 수 있다', async () => {
  await meeting.send(input)
  await meeting.send({ ...input, name: '이수안', day: null })
  const { items, total } = await list(false)
  expect(total).toBe(2)
  const item = items.find(({ name }) => name === '한지우')!
  expect(item).toMatchObject({ mode: content.meet.modes[0].name, faceLabel: faceWith.label, memo: input.memo, answered: false })
  expect(item.day).toMatch(/요일$/)
  expect(items.find(({ name }) => name === '이수안')!.day).toBe('아무 때나')

  await adminMeeting.setAnswered(item.id, true)
  expect((await list(true)).items.map(({ name }) => name)).toEqual(['한지우'])
  await adminMeeting.remove(item.id)
  expect((await list()).total).toBe(1)
})

it('약속 카드를 끄거나 쉬는 요일이거나 예약 주소를 쓰면 받지 않는다', async () => {
  await expect(meeting.send({ ...input, day: shutDay })).rejects.toThrow('해당 요일')
  await expect(meeting.send({ ...input, slug: 'no-such-card' })).rejects.toThrow('받지 않습니다')
  await expect(meeting.send({ ...input, name: '' })).rejects.toThrow('이름')
  await siteRepository.save({ ...content, meet: { ...content.meet, url: 'https://example.com/book' } })
  await expect(meeting.send(input)).rejects.toThrow('받지 않습니다')
  await siteRepository.save({
    ...content,
    faces: content.faces.map((face) => ({ ...face, cards: face.cards.map((item) => ({ ...item, on: item.kind !== 'meet' })) })),
  })
  await expect(meeting.send(input)).rejects.toThrow('받지 않습니다')
  vi.spyOn(meetingRepository, 'countSince').mockResolvedValue(40)
  await siteRepository.save(content)
  await expect(meeting.send(input)).rejects.toThrow('문의가 많아')
  expect((await list()).total).toBe(0)
})

it('약속한 날수가 지나면 누가 명함을 열기만 해도 쪽지가 지워진다', async () => {
  await meeting.send(input)
  const day = 24 * 60 * 60 * 1000
  vi.setSystemTime(Date.now() + content.meet.keepDays * day - 1000)
  await card.find('')
  expect((await meetingRepository.findAll({ answered: null }, page)).total).toBe(1)
  vi.setSystemTime(Date.now() + 2000)
  await card.find('')
  expect((await meetingRepository.findAll({ answered: null }, page)).total).toBe(0)
})

it('건네는 화면은 주인에게만 모든 앞면을 보낸다', async () => {
  expect((await hand.find())!.map(({ key }) => key)).toEqual(content.faces.map(({ key }) => key))
  context.admin = false
  expect(await hand.find()).toBeNull()
  // 받는 사람은 자기 주소의 앞면만 연다.
  const hidden = content.faces.find(({ listed }) => !listed)!
  expect(JSON.stringify(await card.find(''))).not.toContain(hidden.slug)
  expect((await card.find(hidden.slug))!.listed).toBe(false)
})

it('연락처 파일을 주소로 연다', async () => {
  const open = (slug: string) =>
    GET(new Request(`https://card.example/${slug}/contact.vcf`), { params: Promise.resolve({ slug }) })
  const response = await open(faceWith.slug)
  expect(response.headers.get('content-type')).toContain('text/vcard')
  const text = await response.text()
  expect(text).toContain('BEGIN:VCARD')
  expect(text).not.toContain(content.contacts.phone)
  expect((await open('no-such-card')).status).toBe(404)
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  await meeting.send(input)
  const id = (await list()).items[0].id
  context.admin = false
  for (const call of [
    () => list(),
    () => adminMeeting.setAnswered(id, true),
    () => adminMeeting.remove(id),
    () => adminSite.find(),
    () => adminSite.save(content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect((await meetingRepository.findAll({ answered: null }, page)).total).toBe(1)
})
