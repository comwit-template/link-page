import { keepPreviousData, model, query } from '@comwit/state'
import { meeting as api, type MeetingList } from '@/services/admin/api/meeting'
import type { MeetingArgs, MeetingState } from './types'

const LIMIT = 30

export const meeting = model<MeetingState>({
  list: query<MeetingList, MeetingArgs>({
    initialData: { items: [], total: 0, page: 1, limit: LIMIT, totalPages: 0, keepDays: 90 },
    queryFn: ({ answered, page }) => api.findAll({ answered }, { page, limit: LIMIT }),
    placeholderData: keepPreviousData,
  }),
  answered: false,
  page: 1,
  isSaving: false,
})
