import 'server-only'
import type { SiteContent } from '@/lib/site'
import { meetingRepository, siteRepository } from '@/server/repository'

const DAY = 24 * 60 * 60 * 1000

/**
 * 명함 내용을 읽으면서, 약속한 날수가 지난 쪽지를 지운다.
 * 명함이나 관리자를 누가 열기만 해도 지워지므로 따로 예약 작업을 두지 않는다.
 */
export async function openSite(): Promise<SiteContent | null> {
  const content = await siteRepository.find()
  if (content)
    await meetingRepository.removeBefore(new Date(Date.now() - content.meet.keepDays * DAY))
  return content
}
