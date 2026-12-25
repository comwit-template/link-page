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
        toast.error(error instanceof Error ? error.message : '보내지 못했어요. 잠시 뒤에 다시 눌러 주세요.')
        return false
      } finally {
        this.model.isSending = false
      }
    }
  }
  return new SendActions()
})
