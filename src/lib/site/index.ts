import { z } from 'zod'

export { siteCopy } from './copy'
export * from './view'

/** 건네는 화면을 연 적이 있는 주인의 기기에 남기는 표시. */
export const OWNER_KEY = 'card:owner'

/** 명함 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
/** 비워 두거나 https 주소. */
const link = z.union([
  z.literal(''),
  z.url({ protocol: /^https$/, error: '링크는 https:// 로 시작해야 해요.' }).max(500),
])
const localOrHttps = z
  .string()
  .max(500)
  .regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.')

export const photoSchema = z.object({
  url: localOrHttps,
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: localOrHttps.optional(),
})
export type Photo = z.infer<typeof photoSchema>

/** 상대에 따라 건네는 앞면. */
export const faceKeys = ['work', 'guest', 'friend'] as const
export type FaceKey = (typeof faceKeys)[number]
/** 명함 아래에 겹치는 카드. */
export const cardKinds = ['note', 'works', 'shop', 'film', 'meet'] as const
export type CardKind = (typeof cardKinds)[number]
export const contactKinds = [
  'phone',
  'email',
  'messenger',
  'instagram',
  'website',
  'hours',
  'address',
] as const
export type ContactKind = (typeof contactKinds)[number]
/** 눌러 찍는 글씨체. */
export const typeKinds = ['clarendon', 'gothic', 'typewriter'] as const
export type TypeKind = (typeof typeKinds)[number]

/** 다른 화면이 쓰는 주소라 명함 주소로 쓸 수 없다. */
const RESERVED = ['admin', 'api', 'hand', 'privacy', 'offline', 'site', 'login', 'signup', 'account', 'checkout']
const slug = z
  .string()
  .regex(/^[a-z0-9](?:[a-z0-9-]{1,38})[a-z0-9]$/, '주소는 영어 소문자, 숫자, -로 3자부터 40자까지 써 주세요.')
  .refine((value) => !RESERVED.includes(value), '다른 화면이 쓰는 주소예요. 다르게 적어 주세요.')

const faceSchema = z.object({
  key: z.enum(faceKeys),
  /** 건넬 때 고르는 이름. 예: 일로 만난 사람 */
  label: line(12),
  /** 첫 화면에서 손님이 스스로 고르는 말. 예: 일로 만났어요 */
  choice: line(12),
  slug,
  /** 켜면 첫 화면에서 고를 수 있고 검색에 나온다. 끄면 주소를 받은 사람만 연다. */
  listed: z.boolean(),
  /** 종이에 눌러 찍는 두 줄. 휴대폰에서는 두 줄, PC에서는 한 줄로 나온다. */
  title: z.object({ first: line(14), second: optional(14) }),
  name: line(24),
  job: optional(30),
  /** 받은 사람의 연락처에 저장되는 이름. */
  saveAs: line(30),
  type: z.enum(typeKinds),
  /** 종이 옆면 색. */
  edge: z.string().regex(/^#[0-9a-f]{6}$/i, '색은 #e2421c 처럼 적어 주세요.'),
  /** 이 앞면에 보이는 연락처. 전화번호와 주소는 켠 앞면에만 나온다. */
  shows: z
    .array(z.enum(contactKinds))
    .refine((list) => new Set(list).size === list.length, '연락처가 겹쳐요.'),
  note: z.object({ title: optional(40), body: optional(140), photo: photoSchema.nullable() }),
  /** 겹치는 순서. 끈 카드는 나오지 않는다. */
  cards: z
    .array(z.object({ kind: z.enum(cardKinds), on: z.boolean() }))
    .length(cardKinds.length)
    .refine((list) => new Set(list.map(({ kind }) => kind)).size === list.length, '카드가 겹쳐요.'),
})
export type Face = z.infer<typeof faceSchema>

export const siteContentSchema = z.object({
  /** 카드 귀퉁이에 아주 작게 찍히는 이름. 비우면 나오지 않는다. */
  mark: optional(24),
  contacts: z.object({
    phone: z.union([
      z.literal(''),
      z.string().regex(/^[0-9-]{8,20}$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    ]),
    email: z.union([z.literal(''), z.email('메일 주소를 다시 확인해 주세요.')]),
    messenger: link,
    instagram: link,
    website: link,
    hours: optional(60),
    address: optional(100),
  }),
  faces: z
    .array(faceSchema)
    .length(faceKeys.length)
    .refine((list) => new Set(list.map(({ key }) => key)).size === list.length, '앞면이 겹쳐요.')
    .refine((list) => new Set(list.map(({ slug }) => slug)).size === list.length, '앞면마다 주소가 달라야 해요.')
    .refine((list) => list.some(({ listed }) => listed), '첫 화면에 나올 앞면을 하나는 켜 주세요.'),
  works: z.object({
    items: z
      .array(z.object({ title: line(30), detail: optional(40), photo: photoSchema, url: link }))
      .max(16, '작업은 열여섯 개까지 넣을 수 있어요.'),
  }),
  shop: z.object({
    /** 가게 전체로 가는 주소. */
    url: link,
    items: z
      .array(
        z.object({
          name: line(24),
          price: z.number().int().min(0).max(100_000_000),
          url: link,
          /** 협찬이나 제휴 링크. 켜면 「광고」가 붙는다. */
          ad: z.boolean(),
        }),
      )
      .max(6, '카드 한 장에는 여섯 가지까지 넣을 수 있어요.'),
  }),
  film: z.object({
    note: optional(60),
    photo: photoSchema.nullable(),
    items: z
      .array(z.object({ title: line(30), length: optional(12), url: link, ad: z.boolean() }))
      .max(4, '카드 한 장에는 네 편까지 넣을 수 있어요.'),
  }),
  meet: z.object({
    note: optional(60),
    /** 만날 수 있는 요일. 월요일부터 일요일까지. */
    days: z.array(z.boolean()).length(7),
    modes: z.array(z.object({ name: line(20), detail: optional(20) })).min(1).max(4),
    /** 쓰고 있는 예약 주소. 있으면 부탁을 받는 대신 그 주소로 보낸다. */
    url: link,
    /** 받은 부탁을 지우는 날수. */
    keepDays: z.number().int().min(7).max(365),
  }),
  /** 메신저에 보낼 때 나오는 사진(1200×630). */
  share: z.object({ image: photoSchema }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 약속을 잡고 싶은 사람이 남기는 쪽지. */
export const meetingSchema = z.object({
  /** 받은 명함의 주소. */
  slug,
  mode: z.number('어떻게 만날지 골라 주세요.').int().min(0).max(3),
  /** 월요일이 0. 고르지 않으면 아무 때나. */
  day: z.number().int().min(0).max(6).nullable(),
  name: z.string().trim().min(1, '이름을 적어 주세요.').max(20, '이름은 20자까지 쓸 수 있어요.'),
  contact: z
    .string()
    .trim()
    .min(5, '답변받을 전화번호나 이메일을 입력해 주세요.')
    .max(60, '연락처는 60자까지 쓸 수 있어요.'),
  memo: z.string().trim().max(200, '문의 내용은 200자까지 입력할 수 있습니다.'),
  agreed: z.literal(true, '개인정보 수집에 동의해 주세요.'),
})
export type MeetingInput = z.infer<typeof meetingSchema>
