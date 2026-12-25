import { fn } from 'storybook/test'
import { sampleCardApi } from '../../../src/lib/sample-site'
import type { CardAPI } from '../../../src/services/app/api/card'

export const card = { find: fn<CardAPI['find']>(sampleCardApi.find) } satisfies CardAPI
