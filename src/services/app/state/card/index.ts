'use client'

export * from './types'

import { create } from '@comwit/state'
import { loadActions } from './actions/load'
import { card } from './model'
import type { CardActions, CardState } from './types'

export const useCard = create<CardState, CardActions>(card, { actions: [loadActions] })
