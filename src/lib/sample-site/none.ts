import type { CardPage } from '@/lib/site'
import type { CardAPI } from '@/services/app/api/card'
import type { HandAPI } from '@/services/app/api/hand'
import type { MeetingAPI } from '@/services/app/api/meeting'

/**
 * 실제 모드에서 견본 자리에 들어가는 빈 파일(`next.config.ts` 의 resolveAlias).
 * 견본 파일에는 주인의 전화번호와 친구용 주소까지 적혀 있을 수 있는데, 화면 코드는 누구나 내려받아
 * 볼 수 있다. 그래서 실제로 쓸 때는 견본 내용이 화면 코드에 아예 들어가지 않게 한다.
 */
const closed = async () => {
  throw new Error('견본은 실제 모드에서 쓰지 않아요.')
}
export const sampleHand: CardPage[] = []
export const sampleCardApi: CardAPI = { find: closed }
export const sampleHandApi: HandAPI = { find: closed }
export const sampleMeetingApi: MeetingAPI = { send: closed }
