import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminMeetingAPI {
  findAll: (filter: MeetingFilter, pageable: PageRequest) => Promise<MeetingList>
  /** 답했는지 표시한다. */
  setAnswered: (id: string, answered: boolean) => Promise<void>
  /** 쪽지와 연락처를 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type MeetingFilter = { answered: boolean | null }
export type MeetingItem = {
  id: string
  name: string
  contact: string
  memo: string
  /** 작업실에서 만나기 */
  mode: string
  /** 목요일, 아무 때나 */
  day: string
  /** 일로 만난 사람 */
  faceLabel: string
  answered: boolean
  /** 3시간 전 */
  createdLabel: string
}
export type MeetingList = Pageable<MeetingItem> & { keepDays: number }
