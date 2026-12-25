'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { sampleSite } from '@/lib/site-mode'
import { OWNER_KEY, type CardPage } from '@/lib/site'
import styles from './top-bar.module.css'

const never = () => () => {}
/** 건네는 화면은 주인의 휴대폰에만 보인다. */
const isOwner = () => {
  try {
    return sampleSite || localStorage.getItem(OWNER_KEY) !== null
  } catch {
    return sampleSite
  }
}

export function TopBar({ choices }: { choices: CardPage['choices'] }) {
  const owner = useSyncExternalStore(never, isOwner, () => sampleSite)
  return (
    <header className={styles.bar}>
      {choices.length > 1 ? (
        <nav aria-label="어떻게 만났나요?" className={styles.choices}>
          {choices.map(({ label, path, current }) => (
            <Link key={path} href={path} replace aria-current={current ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      ) : null}
      {owner ? (
        <Link href="/hand" className={styles.hand}>
          건네기
        </Link>
      ) : null}
    </header>
  )
}
