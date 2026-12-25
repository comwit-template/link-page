'use client'

export * from './types'

import { create } from '@comwit/state'
import { sendActions } from './actions/send'
import { meeting } from './model'
import type { MeetingActions, MeetingState } from './types'

export const useMeeting = create<MeetingState, MeetingActions>(meeting, { actions: [sendActions] })
