'use client'

import type { SheetOf } from '@/lib/site'
import { Photo } from './photo'
import styles from './sheets.module.css'

export function NoteSheet({ sheet }: { sheet: SheetOf<'note'> }) {
  return (
    <>
      {sheet.photo ? (
        <Photo photo={sheet.photo} alt="" className={styles.portrait} />
      ) : (
        <span className={styles.portrait} aria-hidden="true" />
      )}
      <div className={styles.letter}>
        {sheet.title ? <h2>{sheet.title}</h2> : null}
        <p>{sheet.body}</p>
      </div>
    </>
  )
}
