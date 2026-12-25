import type { Metadata } from 'next'
import { AppLayoutClient } from '@/services/app/page/layout/client'
import Hand from '@/services/app/page/hand'

export const metadata: Metadata = { title: '건네기', robots: { index: false, follow: false } }

/**
 * 인터넷이 끊겨도 열려야 하므로 미리 그려 둔 문서로 내보낸다. 요청 때 읽는 `(app)` 틀을 거치지 않고,
 * 명함 내용은 문서가 아니라 화면이 열린 뒤에 주인에게만 보낸다.
 */
export default function Page() {
  return (
    <AppLayoutClient>
      <Hand />
    </AppLayoutClient>
  )
}
