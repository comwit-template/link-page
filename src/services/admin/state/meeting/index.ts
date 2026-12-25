'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { meeting } from './model'
import type { MeetingActions, MeetingState } from './types'

export const useAdminMeeting = create<MeetingState, MeetingActions>(meeting, { actions: [manageActions] })
