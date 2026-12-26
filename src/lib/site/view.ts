import { siteCopy } from './copy'
import type { CardKind, ContactKind, Face, FaceKey, Photo, SiteContent, TypeKind } from './index'

/**
 * 내용에서 한 사람에게 건넬 것만 골라 낸다. 화면에는 이 결과만 보내므로,
 * 끈 연락처나 다른 앞면의 주소는 브라우저에 닿지 않는다.
 */

export type Contact = { kind: ContactKind; label: string; value: string; href: string | null }
export type Sheet =
  | { kind: 'note'; title: string; body: string; photo: Photo | null }
  | ({ kind: 'works' } & SiteContent['works'])
  | ({ kind: 'shop' } & SiteContent['shop'])
  | ({ kind: 'film' } & SiteContent['film'])
  | ({ kind: 'meet' } & SiteContent['meet'])
export type SheetOf<K extends CardKind> = Extract<Sheet, { kind: K }>

export type FrontView = {
  mark: string
  title: Face['title']
  name: string
  job: string
  type: TypeKind
  edge: string
  contacts: Contact[]
}
export type CardPage = FrontView & {
  key: FaceKey
  label: string
  /** 이 앞면만의 주소. 예: /work */
  path: string
  listed: boolean
  saveAs: string
  sheets: Sheet[]
  /** 첫 화면에서 고를 수 있는 앞면. 주소를 받은 사람만 여는 앞면은 들어가지 않는다. */
  choices: { label: string; path: string; current: boolean }[]
  keepDays: number
  shareImage: Photo
}

const lastPart = (url: string) => new URL(url).pathname.split('/').filter(Boolean).at(-1)

function contactOf(kind: ContactKind, contacts: SiteContent['contacts']): Contact {
  const value = contacts[kind]
  const label = siteCopy.contacts[kind]
  switch (kind) {
    case 'phone':
      return { kind, label, value, href: `tel:${value}` }
    case 'email':
      return { kind, label, value, href: `mailto:${value}` }
    case 'messenger':
      return { kind, label, value: label, href: value }
    case 'instagram': {
      const id = lastPart(value)
      return { kind, label, value: id ? `@${id}` : label, href: value }
    }
    case 'website':
      return { kind, label, value: new URL(value).host.replace(/^www\./, ''), href: value }
    case 'address':
      return { kind, label, value, href: `https://map.naver.com/p/search/${encodeURIComponent(value)}` }
    case 'hours':
      return { kind, label, value, href: null }
  }
}

function sheetOf(kind: CardKind, content: SiteContent, face: Face): Sheet | null {
  switch (kind) {
    case 'note':
      return face.note.title || face.note.body || face.note.photo ? { kind, ...face.note } : null
    case 'works':
      return content.works.items.length ? { kind, ...content.works } : null
    case 'shop':
      return content.shop.items.length ? { kind, ...content.shop } : null
    case 'film':
      return content.film.items.length ? { kind, ...content.film } : null
    case 'meet':
      return { kind, ...content.meet }
  }
}

export function viewFront(content: SiteContent, face: Face): FrontView {
  return {
    mark: content.mark,
    title: face.title,
    name: face.name,
    job: face.job,
    type: face.type,
    edge: face.edge,
    contacts: face.shows
      .filter((kind) => content.contacts[kind])
      .map((kind) => contactOf(kind, content.contacts)),
  }
}

export function viewFace(content: SiteContent, face: Face): CardPage {
  return {
    ...viewFront(content, face),
    key: face.key,
    label: face.label,
    path: `/${face.slug}`,
    listed: face.listed,
    saveAs: face.saveAs,
    sheets: face.cards.flatMap(({ kind, on }) => (on ? (sheetOf(kind, content, face) ?? []) : [])),
    choices: face.listed
      ? content.faces
          .filter(({ listed }) => listed)
          .map(({ choice, slug, key }) => ({ label: choice, path: `/${slug}`, current: key === face.key }))
      : [],
    keepDays: content.meet.keepDays,
    shareImage: content.share.image,
  }
}

/** 주소에 맞는 앞면. 주소가 비면(첫 화면) 고를 수 있는 앞면 중 맨 앞의 것. */
export const findFace = (content: SiteContent, slug: string) =>
  content.faces.find((face) => (slug ? face.slug === slug : face.listed)) ?? null

/** 예: Eden Baek */
export const fullTitle = ({ first, second }: Face['title']) => [first, second].filter(Boolean).join(' ')
/** 예: 48,000원 */
export const won = (price: number) => `${price.toLocaleString('ko-KR')}원`
