import { action, OnError } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import { meeting as api } from '@/services/admin/api/meeting'
import { meeting } from '../model'
import type { MeetingActions, MeetingItem } from '../types'

const toastError = (error: unknown) =>
  toast.error(error instanceof Error ? error.message : '처리하지 못했어요.')

export const manageActions = action<MeetingActions>(({ state }) => {
  class ManageActions {
    private model = state(meeting)

    filter(answered: boolean | null) {
      this.model.answered = answered
      this.model.page = 1
    }
    setPage(page: number) {
      this.model.page = page
    }

    @OnError(toastError)
    async setAnswered(item: MeetingItem, answered: boolean) {
      await this.change(() => api.setAnswered(item.id, answered))
      toast.success(answered ? '답한 쪽지로 옮겼어요.' : '답할 쪽지로 옮겼어요.')
    }

    @OnError(toastError)
    async remove(item: MeetingItem) {
      const confirmed = await popup.confirm({
        title: `${item.name} 님의 쪽지를 지울까요?`,
        description: '연락처까지 지워지고 되돌릴 수 없어요.',
        confirmText: '지우기',
        destructive: true,
      })
      if (!confirmed) return
      await this.change(() => api.remove(item.id))
      toast.success('쪽지를 지웠어요.')
    }

    private async change(work: () => Promise<void>) {
      this.model.isSaving = true
      try {
        await work()
        await this.model.list.query({ answered: this.model.answered, page: this.model.page })
      } finally {
        this.model.isSaving = false
      }
    }
  }
  return new ManageActions()
})
