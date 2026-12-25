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
          <h1>없는 명함이에요</h1>
          <p>주소가 바뀌었을 수 있어요. 건네준 분에게 다시 물어봐 주세요.</p>
          <Link href="/">첫 화면으로</Link>
        </div>
      </PaperCard>
    </main>
  )
}
