import { fn } from 'storybook/test'
import type { MeetingAPI } from '../../../src/services/app/api/meeting'

export const meeting = { send: fn<MeetingAPI['send']>(async () => {}) } satisfies MeetingAPI
