import type { CardPage } from '@/lib/site'

export interface HandAPI {
  /** 건넬 수 있는 앞면 모두. 주인이 로그인하지 않았으면 null. */
  find: () => Promise<CardPage[] | null>
}
