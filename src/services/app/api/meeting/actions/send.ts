'use server'

import { findFace, meetingSchema, type MeetingInput } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { meetingRepository } from '@/server/repository'
import { openSite } from '@/server/site'

const HOUR = 60 * 60 * 1000
/** 한 사람이 쓰는 명함에는 넉넉하고, 장난으로 채우기에는 모자란 수. */
const NEW_PER_HOUR = 40

async function _send(input: MeetingInput): Promise<void> {
  const parsed = meetingSchema.safeParse(input)
  if (!parsed.success) throw new ActionError(parsed.error.issues[0].message)
  const { slug, mode, day, name, contact, memo } = parsed.data
  const content = await openSite()
  const face = content && findFace(content, slug)
  const isOpen = face?.cards.some(({ kind, on }) => kind === 'meet' && on) && !content?.meet.url
  const picked = content?.meet.modes[mode]
  if (!face || !isOpen || !picked) throw new ActionError('지금은 약속을 받지 않아요.')
  if (day !== null && !content.meet.days[day])
    throw new ActionError('그 요일은 쉬어요. 다른 요일을 골라 주세요.')
  if ((await meetingRepository.countSince(new Date(Date.now() - HOUR))) >= NEW_PER_HOUR)
    throw new ActionError('부탁이 한꺼번에 몰렸어요. 조금 뒤에 다시 보내 주세요.')
  await meetingRepository.create({ faceLabel: face.label, mode: picked.name, day, name, contact, memo })
}

export const send = createAction(_send)
