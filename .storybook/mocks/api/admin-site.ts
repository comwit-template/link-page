import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { AdminSiteAPI } from '../../../src/services/admin/api/site'

export const site = {
  find: fn<AdminSiteAPI['find']>(async () => structuredClone(sampleData.content)),
  save: fn<AdminSiteAPI['save']>(async () => {}),
} satisfies AdminSiteAPI
