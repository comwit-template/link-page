import { fn } from 'storybook/test'
import { sampleHandApi } from '../../../src/lib/sample-site'
import type { HandAPI } from '../../../src/services/app/api/hand'

export const hand = { find: fn<HandAPI['find']>(sampleHandApi.find) } satisfies HandAPI
