import { model } from '@comwit/state'
import type { MeetingState } from './types'

export const meeting = model<MeetingState>({ isSending: false })
