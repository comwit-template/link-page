import type { MeetingInput } from '@/lib/site'

export interface MeetingAPI {
  /** 약속을 잡고 싶다는 쪽지를 남긴다. */
  send: (input: MeetingInput) => Promise<void>
}
