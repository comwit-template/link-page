import { resolveActions } from '@/lib/utils'

export * from './types'

import { findAll } from './actions/find-all'
import { remove } from './actions/remove'
import { setAnswered } from './actions/set-answered'

export const meeting = resolveActions({ findAll, setAnswered, remove })
