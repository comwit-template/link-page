import type { MeetingInput } from '@/lib/site'

export type MeetingState = { isSending: boolean }
export type MeetingActions = {
  /** 보냈으면 true. 실패하면 이유를 알리고 false. */
  send(input: MeetingInput): Promise<boolean>
}
