import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleData } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteContentSchema } from '@/lib/site'
import { siteRepository } from '@/server/repository'
import { card } from '@/services/app/api/card'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

/** 저장소에 올린 상태. 주소만 바뀐다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      return [url, { url: `https://assets.invalid${url}`, width: 4, height: 5 }]
    }),
  )

it('옮긴 뒤에도 명함이 견본과 같고, 사진은 모두 저장소 주소를 쓴다', async () => {
  expect(await seedSite(photos())).toEqual({ siteKept: false })
  const stored = (await siteRepository.find())!
  expect(siteContentSchema.safeParse(stored).success).toBe(true)
  expect(JSON.stringify(stored)).not.toMatch(/"url":"\//)
  // 사진 크기를 뺀 글과 순서는 견본과 같다.
  const words = (value: unknown) =>
    JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''), (key, item) =>
      ['width', 'height', 'thumb', 'slug'].includes(key) ? undefined : item,
    )
  expect(words(stored)).toEqual(words(sampleData.content))
  expect((await card.find(''))!.name).toBe(sampleData.content.faces[0].name)
})

it('첫 화면에 나오지 않는 앞면은 공개된 견본과 다른 주소를 받는다', async () => {
  await seedSite(photos())
  const { faces } = (await siteRepository.find())!
  for (const [index, face] of sampleData.content.faces.entries()) {
    if (face.listed) expect(faces[index].slug).toBe(face.slug)
    else expect(faces[index].slug).not.toBe(face.slug)
  }
})

it('다시 실행해도 주인이 고친 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, mark: 'My Card' })
  expect(await seedSite(photos())).toEqual({ siteKept: true })
  expect((await siteRepository.find())!.mark).toBe('My Card')
})

it('인사 카드에 사진을 등록하고 지워도 제목과 글은 남는다', async () => {
  await seedSite(photos())
  const site = (await siteRepository.find())!
  const note = async () => (await card.find(''))!.sheets.find((sheet) => sheet.kind === 'note')
  expect(await note()).toMatchObject({ photo: null })
  const original = site.faces[0].note
  for (const photo of [site.works.items[0].photo, null]) {
    const next = { ...original, photo }
    await siteRepository.save({
      ...site,
      faces: site.faces.map((face, index) => (index === 0 ? { ...face, note: next } : face)),
    })
    expect(await note()).toMatchObject(next)
  }
})
