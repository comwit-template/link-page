import { resolveActions } from '@/lib/utils'

export * from './types'

import { send } from './actions/send'

export const meeting = resolveActions({ send })
