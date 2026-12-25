'use client'

import Link from 'next/link'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useCard } from '@/services/app/state/card'
import styles from './privacy.module.css'

const { consent } = siteCopy

export default function Privacy() {
  const card = useCard((state) => ({ page: state.page.suspend('') }))
  const page = card.page.data
  if (!page) return null
  const email = page.contacts.find(({ kind }) => kind === 'email')?.value
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>
        <ArrowLeftIcon />
        명함으로
      </Link>
      <h1>개인정보 안내</h1>
      <h2>약속을 잡을 때</h2>
      <dl>
        <div>
          <dt>받는 정보</dt>
          <dd>{consent.items}</dd>
        </div>
        <div>
          <dt>쓰는 곳</dt>
          <dd>{consent.purpose} 써요</dd>
        </div>
        <div>
          <dt>지우는 때</dt>
          <dd>남긴 날부터 {page.keepDays}일이 지나면 지워요</dd>
        </div>
      </dl>
      <p>동의하지 않아도 명함은 그대로 볼 수 있어요. 그때는 약속 쪽지만 남길 수 없어요.</p>
      <h2>명함을 볼 때</h2>
      <p>누가 언제 명함을 열어 봤는지 기록하지 않아요. QR과 연락처 파일은 이 사이트에서 바로 만들고 다른 회사에 보내지 않아요.</p>
      <p>인스타그램, 유튜브, 가게처럼 밖으로 나가는 링크를 누르면 그 서비스의 약관을 따라요.</p>
      <h2>먼저 지우고 싶을 때</h2>
      <p>{email ? `${email}로 알려 주시면 바로 지울게요.` : `${page.name}에게 알려 주시면 바로 지울게요.`}</p>
    </main>
  )
}
