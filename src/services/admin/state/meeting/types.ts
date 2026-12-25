import type { Query } from '@comwit/state'
import type { MeetingItem, MeetingList } from '@/services/admin/api/meeting'

export type { MeetingItem } from '@/services/admin/api/meeting'

export type MeetingArgs = { answered: boolean | null; page: number }
export type MeetingState = {
  list: Query<MeetingList, MeetingArgs>
  answered: boolean | null
  page: number
  isSaving: boolean
}
export type MeetingActions = {
  filter(answered: boolean | null): void
  setPage(page: number): void
  setAnswered(item: MeetingItem, answered: boolean): Promise<void>
  remove(item: MeetingItem): Promise<void>
}
