'use server'

import { kstRelativeTime } from '@/lib/kst'
import { siteCopy } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { meetingRepository, type PageRequest } from '@/server/repository'
import { openSite } from '@/server/site'
import type { MeetingFilter, MeetingList } from '../types'

async function _findAll(filter: MeetingFilter, pageable: PageRequest): Promise<MeetingList> {
  await requireAdmin()
  const content = await openSite()
  if (!content) throw new ActionError('명함 내용을 아직 옮기지 않았어요.')
  const found = await meetingRepository.findAll(filter, pageable)
  return {
    ...found,
    keepDays: content.meet.keepDays,
    items: found.items.map(({ id, name, contact, memo, mode, day, faceLabel, answered, createdAt }) => ({
      id,
      name,
      contact,
      memo,
      mode,
      day: day === null ? '아무 때나' : `${siteCopy.days[day]}요일`,
      faceLabel,
      answered,
      createdLabel: kstRelativeTime(createdAt),
    })),
  }
}

export const findAll = createAction(_findAll)
