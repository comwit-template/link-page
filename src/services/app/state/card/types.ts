import type { Query } from '@comwit/state'
import type { CardPage } from '@/lib/site'

export type CardState = { page: Query<CardPage | null, string> }
export type CardActions = { refresh(slug: string): Promise<void> }
