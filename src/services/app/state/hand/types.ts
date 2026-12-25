import type { Query } from '@comwit/state'
import type { CardPage, FaceKey } from '@/lib/site'

export type HandState = {
  /** 건넬 수 있는 앞면. 로그인하지 않았으면 null. */
  cards: Query<CardPage[] | null>
  picked: FaceKey | null
  /** 인터넷이 끊겨도 다시 열 수 있게 이 휴대폰에 담아 두었는지. */
  isKept: boolean
}
export type HandActions = {
  pick(key: FaceKey | null): void
  keep(): Promise<void>
}
