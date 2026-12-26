import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import type { MeetingInput } from '@/lib/site'
import { meetingApi } from '../../source'
import { meeting } from '../model'
import type { MeetingActions } from '../types'

export const sendActions = action<MeetingActions>(({ state }) => {
  class SendActions {
    private model = state(meeting)
    async send(input: MeetingInput) {
      if (this.model.isSending) return false
      this.model.isSending = true
      try {
        await meetingApi.send(input)
        return true
      } catch (error) {
        toast.error(error instanceof Error ? error.message : '문의 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.')
        return false
      } finally {
        this.model.isSending = false
      }
    }
  }
  return new SendActions()
})
