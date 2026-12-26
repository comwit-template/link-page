'use client'

import Link from 'next/link'
import type { CardPage } from '@/lib/site'
import styles from './footer.module.css'

export function Footer({ page }: { page: CardPage }) {
  return (
    <footer className={styles.footer}>
      <p>{page.name}</p>
      <Link href="/privacy">개인정보 안내</Link>
    </footer>
  )
}
