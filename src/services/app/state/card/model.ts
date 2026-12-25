import { model, query } from '@comwit/state'
import type { CardPage } from '@/lib/site'
import { cardApi } from '../source'
import type { CardState } from './types'

export const card = model<CardState>({
  page: query<CardPage | null, string>({
    initialData: null,
    queryFn: (slug) => cardApi.find(slug),
  }),
})
