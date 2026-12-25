'use client'

import { siteCopy } from '@/lib/site'
import styles from './sheets.module.css'

/** 협찬이나 제휴로 거는 링크라고 알린다. */
export function AdMark() {
  return <small className={styles.ad}>{siteCopy.ad}</small>
}
