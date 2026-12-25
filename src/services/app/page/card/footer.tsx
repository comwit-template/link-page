'use client'

import Link from 'next/link'
import { sampleSite } from '@/lib/site-mode'
import type { CardPage } from '@/lib/site'
import styles from './footer.module.css'

export function Footer({ page }: { page: CardPage }) {
  return (
    <footer className={styles.footer}>
      <p>{page.name}</p>
      <Link href="/privacy">개인정보 안내</Link>
      {sampleSite ? <p className={styles.sample}>사람과 가게, 작업은 지어낸 견본이고 사진은 AI로 만들었어요.</p> : null}
    </footer>
  )
}
