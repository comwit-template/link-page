/**
 * 화면 곳곳에서 함께 쓰는 낱말. 이름, 연락처, 작업처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  /** 카드마다 종이에 눌러 찍는 말. 네다섯 글자의 짧은 말이 가장 예쁘다. */
  pressed: { note: 'Hello', works: 'Work', shop: 'Shop', film: 'Film', meet: 'Meet' },
  /** 관리자와 읽어 주는 화면에 나오는 카드 이름. */
  cards: { note: '인사', works: '작업', shop: '가게', film: '영상', meet: '약속 잡기' },
  contacts: {
    phone: '전화',
    email: '메일',
    messenger: '카카오톡',
    instagram: '인스타그램',
    website: '홈페이지',
    hours: '여는 시간',
    address: '주소',
  },
  types: { clarendon: '클라렌던', gothic: '고딕', typewriter: '타자기' },
  days: ['월', '화', '수', '목', '금', '토', '일'],
  /** 협찬이나 제휴로 거는 링크에 붙인다. */
  ad: '광고',
  consent: {
    label: '개인정보 수집에 동의합니다',
    items: '이름, 연락처, 상담 방식, 희망 요일, 문의 내용',
    purpose: '일정 조율과 답변에만',
  },
} as const
