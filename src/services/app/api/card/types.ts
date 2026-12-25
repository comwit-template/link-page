import type { CardPage } from '@/lib/site'

export interface CardAPI {
  /** 주소에 맞는 앞면. 빈 글자면 첫 화면의 앞면. 없는 주소면 null. */
  find: (slug: string) => Promise<CardPage | null>
}
