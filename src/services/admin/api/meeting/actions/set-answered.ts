'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { meetingRepository } from '@/server/repository'

async function _setAnswered(id: string, answered: boolean): Promise<void> {
  await requireAdmin()
  await meetingRepository.setAnswered(id, answered)
}

export const setAnswered = createAction(_setAnswered)
