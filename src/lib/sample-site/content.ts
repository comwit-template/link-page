import type { ImageAsset } from '@/lib/image'
import type { SiteContent } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 명함이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 사람과 가게, 작업은 모두 지어낸 예시이고 사진은 AI로 만든다(docs/photos.md).
 * 전화번호와 주소는 자리표시이고 어느 앞면에도 켜 두지 않았다.
 */

/** `public/site/` 의 사진. 목록과 관리자에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string): ImageAsset => ({
  url: `/site/${name}.webp`,
  width: 1200,
  height: 1500,
  thumb: `/site/${name}-s.webp`,
})
const work = (title: string, detail: string, name: string) => ({ title, detail, photo: photo(name), url: '' })
const VERMILION = '#e2421c'

export const content: SiteContent = {
  mark: 'Paper Hello',
  contacts: {
    phone: '010-0000-0000',
    email: 'hello@example.com',
    messenger: 'https://open.kakao.com/',
    instagram: 'https://www.instagram.com/',
    website: 'https://example.com/',
    hours: '목–토 오후 1시–7시',
    address: '서울특별시 ○○구 ○○로 00, 2층',
  },
  faces: [
    {
      key: 'work',
      label: '일로 만난 사람',
      choice: '작가 명함',
      slug: 'work',
      listed: true,
      title: { first: 'Eden', second: 'Baek' },
      name: '백이든',
      job: '종이 조형 작가',
      saveAs: '백이든',
      type: 'clarendon',
      edge: VERMILION,
      shows: ['email', 'website', 'instagram'],
      note: {
        title: '공간에 맞춘 종이 조형물',
        body: '매장 창가에 걸 모빌부터 전시 작품과 촬영 배경까지 만듭니다. 제작 전에 작은 종이 모형으로 형태를 먼저 보여 드립니다.',
        photo: null,
      },
      cards: [
        { kind: 'works', on: true },
        { kind: 'note', on: true },
        { kind: 'film', on: true },
        { kind: 'meet', on: true },
        { kind: 'shop', on: false },
      ],
    },
    {
      key: 'guest',
      label: '가게 손님',
      choice: '가게 명함',
      slug: 'open-fold',
      listed: true,
      title: { first: 'Open', second: 'Fold' },
      name: '오픈폴드',
      job: '작은 종이 가게',
      saveAs: '오픈폴드',
      type: 'clarendon',
      edge: VERMILION,
      shows: ['hours', 'instagram', 'email'],
      note: { title: '', body: '', photo: null },
      cards: [
        { kind: 'shop', on: true },
        { kind: 'works', on: true },
        { kind: 'film', on: true },
        { kind: 'meet', on: true },
        { kind: 'note', on: false },
      ],
    },
    {
      key: 'friend',
      label: '친구',
      choice: '친구예요',
      slug: 'just-eden-k7m2',
      listed: false,
      title: { first: 'Just', second: 'Eden' },
      name: '이든',
      job: '답장은 느려도 꼭 합니다',
      saveAs: '이든',
      type: 'clarendon',
      edge: VERMILION,
      shows: ['messenger', 'email'],
      note: {
        title: '이번 주는 작업실에 있어',
        body: '토요일까지 저녁마다 있어. 종이 부스러기 묻어도 되는 옷 입고 와. 올 때 귤 한 봉지.',
        photo: null,
      },
      cards: [
        { kind: 'note', on: true },
        { kind: 'film', on: true },
        { kind: 'meet', on: true },
        { kind: 'works', on: false },
        { kind: 'shop', on: false },
      ],
    },
  ],
  works: {
    items: [
      work('접힌 창', '매장 창가용 주름 장식', 'fold-window'),
      work('흰 계단', '전시용 종이 계단', 'white-stair'),
      work('종이 물결', '촬영용 종이 배경벽', 'paper-wave'),
      work('한 장의 의자', '종이 한 장을 자르지 않고 접은 모형', 'one-chair'),
      work('겹겹이', '한 겹씩 도려낸 원', 'twelve-layers'),
      work('바람 드는 벽', '종이를 접어 만든 창살', 'breathing-wall'),
      work('주홍 단면', '옆면에만 색을 넣은 묶음', 'red-edge'),
      work('접는 연습', '책상 위의 작은 모형들', 'practice'),
    ],
  },
  shop: {
    url: 'https://smartstore.naver.com/',
    items: [
      { name: '세 조각 모빌', price: 38000, url: 'https://smartstore.naver.com/', ad: false },
      { name: '주름 전등갓', price: 64000, url: 'https://smartstore.naver.com/', ad: false },
      { name: '압인 카드 10장', price: 18000, url: 'https://smartstore.naver.com/', ad: false },
      { name: '접어 세우는 달력', price: 16000, url: 'https://smartstore.naver.com/', ad: false },
      { name: '작업실에서 쓰는 종이칼', price: 24000, url: 'https://smartstore.naver.com/', ad: true },
    ],
  },
  film: {
    note: '종이 접기부터 설치까지 손동작을 담았습니다.',
    photo: photo('hands'),
    items: [
      { title: '한 장으로 계단 접기', length: '8분', url: 'https://www.youtube.com/', ad: false },
      { title: '창가에 종이 장식 달기', length: '4분', url: 'https://www.youtube.com/', ad: false },
      { title: '종이칼 고르는 법', length: '6분', url: 'https://www.youtube.com/', ad: true },
    ],
  },
  meet: {
    note: '진한 글씨는 상담 가능 요일입니다. 시간은 따로 정합니다.',
    days: [false, true, false, true, true, true, false],
    modes: [
      { name: '작업실 방문 상담', detail: '1시간' },
      { name: '전화 상담', detail: '20분' },
      { name: '작업실에서 종이 고르기', detail: '30분' },
    ],
    url: '',
    keepDays: 90,
  },
  share: { image: { url: '/og.png', width: 1200, height: 630 } },
}
