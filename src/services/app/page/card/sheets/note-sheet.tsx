'use client'

import { Pressed } from '@/lib/components/paper-card'
import { siteCopy, type SheetOf } from '@/lib/site'
import { Photo } from './photo'
import styles from './sheets.module.css'

export function NoteSheet({ sheet }: { sheet: SheetOf<'note'> }) {
  return (
    <>
      {sheet.photo ? (
        <Photo photo={sheet.photo} alt="" className={styles.portrait} />
      ) : (
        <Pressed className={styles.word} aria-hidden="true">
          {siteCopy.pressed.note}
        </Pressed>
      )}
      <div className={styles.letter}>
        {sheet.title ? <h2>{sheet.title}</h2> : null}
        <p>{sheet.body}</p>
      </div>
    </>
  )
}
