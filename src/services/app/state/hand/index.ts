'use client'

export * from './types'

import { create } from '@comwit/state'
import { chooseActions } from './actions/choose'
import { hand } from './model'
import type { HandActions, HandState } from './types'

export const useHand = create<HandState, HandActions>(hand, { actions: [chooseActions] })
