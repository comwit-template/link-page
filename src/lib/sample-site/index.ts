import { findFace, meetingSchema, viewFace } from '@/lib/site'
import type { CardAPI } from '@/services/app/api/card'
import type { HandAPI } from '@/services/app/api/hand'
import type { MeetingAPI } from '@/services/app/api/meeting'
import { content } from './content'

/** 테스트, 스토리, `pnpm seed:site` 가 함께 쓰는 견본 내용. */
export const sampleData = { content }

export const sampleCardApi: CardAPI = {
  async find(slug) {
    const face = findFace(content, slug)
    return face ? structuredClone(viewFace(content, face)) : null
  },
}

export const sampleHand = content.faces.map((face) => viewFace(content, face))
export const sampleHandApi: HandAPI = { find: async () => sampleHand }

/** 견본에서 남긴 부탁은 아무 데도 보내지 않는다. */
export const sampleMeetingApi: MeetingAPI = {
  async send(input) {
    meetingSchema.parse(input)
  },
}
