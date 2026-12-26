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
      <h2>일정을 문의할 때</h2>
      <dl>
        <div>
          <dt>수집 항목</dt>
          <dd>{consent.items}</dd>
        </div>
        <div>
          <dt>수집 목적</dt>
          <dd>{consent.purpose} 사용합니다.</dd>
        </div>
        <div>
          <dt>보관 기간</dt>
          <dd>문의일로부터 {page.keepDays}일 후 삭제합니다.</dd>
        </div>
      </dl>
      <p>개인정보 수집에 동의하지 않아도 명함은 볼 수 있습니다. 일정 문의를 보내려면 동의가 필요합니다.</p>
      <h2>명함을 볼 때</h2>
      <p>누가 언제 명함을 열었는지 기록하지 않습니다. QR 코드와 연락처 파일은 이 사이트에서 만들며 다른 회사에 보내지 않습니다.</p>
      <p>인스타그램, 유튜브, 온라인 스토어 등 외부 사이트에서는 각 서비스의 약관을 적용합니다.</p>
      <h2>삭제 요청</h2>
      <p>{email ? `${email}로 요청하시면 바로 삭제합니다.` : `${page.name}에게 요청하시면 바로 삭제합니다.`}</p>
    </main>
  )
}
