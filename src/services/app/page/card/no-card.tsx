'use client'

import Link from 'next/link'
import { PaperCard, Pressed } from '@/lib/components/paper-card'
import styles from './no-card.module.css'

/** 주소가 바뀌었거나 잘못 적은 명함. */
export function NoCard() {
  return (
    <main className={styles.page}>
      <PaperCard edge="#e2421c" type="clarendon" className={styles.card}>
        <div className={styles.body}>
          <Pressed className={styles.word}>Oh no</Pressed>
          <h1>명함을 찾을 수 없습니다</h1>
          <p>명함을 건넨 분에게 최신 링크를 요청해 주세요.</p>
          <Link href="/">첫 화면으로</Link>
        </div>
      </PaperCard>
    </main>
  )
}
