import { sampleCardApi, sampleHand, sampleHandApi, sampleMeetingApi } from '@/lib/sample-site'
import { sampleSite } from '@/lib/site-mode'
import { card } from '@/services/app/api/card'
import { hand } from '@/services/app/api/hand'
import { meeting } from '@/services/app/api/meeting'

/**
 * 견본과 실제가 갈리는 유일한 곳. 상태 모델과 메타데이터가 모두 여기서 가져온다.
 * `api/*\/index.ts` 는 빌드가 통째로 바꿔 쓰므로 그쪽에 조건을 넣지 않는다.
 */
export const cardApi = sampleSite ? sampleCardApi : card
export const handApi = sampleSite ? sampleHandApi : hand
export const meetingApi = sampleSite ? sampleMeetingApi : meeting
/** 견본의 건네는 화면은 첫 HTML 부터 다 그린다. */
export const firstHand = sampleSite ? sampleHand : null
