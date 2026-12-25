import { existsSync, readdirSync, readFileSync } from 'node:fs'
import jsQR from 'jsqr'
import { expect, it } from 'vitest'
import { emWidth } from '@/lib/components/paper-card/fit'
import { qrPath } from '@/lib/qr'
import { sampleData } from '@/lib/sample-site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'
import {
  findFace,
  fullTitle,
  meetingSchema,
  siteContentSchema,
  viewFace,
  won,
  type SiteContent,
} from '@/lib/site'
import { vcard, vcardName } from '@/lib/vcard'
import { samplePhotos } from '../scripts/seed/site'

const { content } = sampleData
const change = (key: string, part: Partial<SiteContent['faces'][number]>): SiteContent => ({
  ...content,
  faces: content.faces.map((face) => (face.key === key ? { ...face, ...part } : face)),
})
const face = (key: string, from = content) => from.faces.find((item) => item.key === key)!

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const files = Object.values(samplePhotos())
  expect(files.length).toBeGreaterThan(0)
  for (const file of files) {
    expect(existsSync(file), file).toBe(true)
    if (file.includes('/site/')) expect(existsSync(file.replace('.webp', '-s.webp')), file).toBe(true)
  }
  expect(existsSync('public/site/paper.webp')).toBe(true)
})

it('세팅 프롬프트가 어디서나 같은 글이고, 채울 빈칸이 줄마다 하나씩 있다', () => {
  // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
  for (const file of ['README.md', 'AGENTS.md'])
    expect(readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, ''), file).toContain(SETUP_PROMPT)
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':')).length
  expect(blanks).toBeGreaterThanOrEqual(5)
  expect(blanks).toBeLessThanOrEqual(8)
})

it('끈 연락처와 고를 수 없는 앞면은 화면으로 보내지 않는다', () => {
  const hidden = change('friend', { listed: false, slug: 'secret-address' })
  for (const key of ['work', 'guest']) {
    const sent = JSON.stringify(viewFace(hidden, { ...face(key, hidden), shows: ['email'], listed: true }))
    expect(sent).not.toContain('secret-address')
    expect(sent).not.toContain(content.contacts.phone)
    expect(sent).not.toContain(content.contacts.address)
  }
  const open = change('friend', { shows: ['phone', 'address'] })
  expect(viewFace(open, face('friend', open)).contacts.map(({ kind }) => kind)).toEqual(['phone', 'address'])
  // 켰어도 적지 않은 연락처는 나오지 않는다.
  const blank = { ...open, contacts: { ...open.contacts, phone: '' } }
  expect(viewFace(blank, face('friend', blank)).contacts.map(({ kind }) => kind)).toEqual(['address'])
})

it('주소로 앞면을 찾고, 첫 화면에는 고를 수 있는 앞면만 나온다', () => {
  for (const item of content.faces) expect(findFace(content, item.slug)?.key).toBe(item.key)
  expect(findFace(content, 'no-such-card')).toBeNull()
  const turned = change(content.faces[0].key, { listed: false })
  expect(findFace(turned, '')?.listed).toBe(true)
  const { choices } = viewFace(content, findFace(content, '')!)
  expect(choices.filter(({ current }) => current)).toHaveLength(1)
  expect(choices).toHaveLength(content.faces.filter(({ listed }) => listed).length)
})

it('앞면마다 주소가 다르고, 다른 화면의 주소는 쓸 수 없고, 모두 숨길 수는 없다', () => {
  const [first, second] = content.faces
  for (const wrong of [
    change(first.key, { slug: second.slug }),
    change(first.key, { slug: 'hand' }),
    change(first.key, { slug: '한글주소' }),
    change(first.key, { slug: 'ab' }),
    { ...content, faces: content.faces.map((item) => ({ ...item, listed: false })) },
    { ...content, contacts: { ...content.contacts, website: 'javascript:alert(1)' } },
    { ...content, contacts: { ...content.contacts, website: 'http://example.com' } },
  ])
    expect(siteContentSchema.safeParse(wrong).success).toBe(false)
})

it('카드를 끄거나 비우면 겹치지 않는다', () => {
  const cards = face('work').cards.map((card) => ({ ...card, on: true }))
  const all = change('work', { cards, note: { title: '안녕', body: '', photo: null } })
  expect(viewFace(all, face('work', all)).sheets.map(({ kind }) => kind)).toEqual(cards.map(({ kind }) => kind))
  const empty = { ...all, works: { items: [] }, shop: { ...all.shop, items: [] }, film: { ...all.film, items: [] } }
  const quiet = { ...face('work', empty), note: { title: '', body: '', photo: null } }
  expect(viewFace(empty, quiet).sheets.map(({ kind }) => kind)).toEqual(['meet'])
})

it('QR 을 카메라처럼 읽으면 그 앞면의 주소가 나온다', () => {
  for (const { slug } of content.faces) {
    const url = `https://a1b2c3d4e5.app.comwit.link/${slug}`
    const { path, size } = qrPath(url)
    const scale = 4
    const side = (size + 8) * scale
    const pixels = new Uint8ClampedArray(side * side * 4).fill(255)
    for (const [, x, y, width] of path.matchAll(/M(\d+) (\d+)h(\d+)/g))
      for (let row = 0; row < scale; row++)
        for (let column = 0; column < Number(width) * scale; column++) {
          const at = (((Number(y) + 4) * scale + row) * side + (Number(x) + 4) * scale + column) * 4
          pixels.fill(0, at, at + 3)
        }
    expect(jsQR(pixels, side, side)?.data).toBe(url)
  }
})

it('연락처 파일에는 이 앞면에 켠 것만 들어가고 한 줄이 75바이트를 넘지 않는다', () => {
  const open = change('work', {
    saveAs: '백이든, 종이; 작가',
    job: '가게 창가와 전시장에 놓는 종이 구조물을 만드는 사람',
    shows: ['phone', 'email', 'hours', 'address'],
  })
  const text = vcard(viewFace(open, face('work', open)), 'https://card.example')
  expect(text.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true)
  expect(text.endsWith('END:VCARD\r\n')).toBe(true)
  for (const line of text.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
  const flat = text.replaceAll('\r\n ', '')
  expect(flat).toContain('FN:백이든\\, 종이\\; 작가\r\n')
  expect(flat).toContain('N:;백이든\\, 종이\\; 작가;;;\r\n')
  expect(flat).toContain(`TEL;TYPE=CELL:${content.contacts.phone}\r\n`)
  expect(flat).toContain('ADR;TYPE=WORK:;;')
  expect(flat).toContain(`item1.URL:https://card.example/${face('work').slug}\r\nitem1.X-ABLabel:명함\r\n`)
  expect(flat).not.toContain(content.contacts.messenger)
  const linked = vcard(viewFace(content, { ...face('work'), shows: ['instagram'] }), 'https://card.example')
  expect(linked).toContain(`item1.URL:${content.contacts.instagram}\r\nitem1.X-ABLabel:인스타그램\r\nitem2.URL:`)
  const closed = vcard(viewFace(content, { ...face('work'), shows: [] }), 'https://card.example')
  expect(closed).not.toMatch(/TEL|EMAIL|ADR/)
  expect(vcardName({ ...viewFace(content, face('work')), saveAs: 'a/b' })).toBe('a b.vcf')
})

it('이름이 길면 글자를 줄여 카드 폭 안에 넣는다', () => {
  for (const { title, type } of content.faces) expect(emWidth(fullTitle(title), type)).toBeGreaterThan(2)
  expect(emWidth('Mmmmmm', 'clarendon')).toBeGreaterThan(emWidth('Illlll', 'clarendon'))
  expect(emWidth('백이든', 'gothic')).toBeCloseTo(2.46)
  expect(won(48000)).toBe('48,000원')
})

it('약속 쪽지는 이름과 연락처, 동의가 있어야 한다', () => {
  const base = { slug: 'work', mode: 0, day: null, name: ' 한지우 ', contact: '010-0000-0000', memo: '', agreed: true }
  expect(meetingSchema.parse(base)).toMatchObject({ name: '한지우', day: null })
  for (const wrong of [{ name: ' ' }, { contact: '1' }, { agreed: false }, { mode: null }, { day: 7 }, { slug: 'admin' }])
    expect(meetingSchema.safeParse({ ...base, ...wrong }).success, JSON.stringify(wrong)).toBe(false)
})

it('견본은 한 곳에서만 불러오고, 실제 모드의 화면 코드에서는 빈 파일로 바뀐다', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
  const users = files.filter(
    (file) => !file.includes('sample-site') && readFileSync(`src/${file}`, 'utf8').includes('/sample-site'),
  )
  expect(users).toEqual(['services/app/state/source.ts'])
  expect(readFileSync('next.config.ts', 'utf8')).toContain('"@/lib/sample-site": "./src/lib/sample-site/none.ts"')
})
