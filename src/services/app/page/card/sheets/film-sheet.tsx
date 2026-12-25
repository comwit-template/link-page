'use client'

import { Pressed } from '@/lib/components/paper-card'
import { OutLink } from '@/lib/components/out-link'
import { siteCopy, type SheetOf } from '@/lib/site'
import { AdMark } from './ad-mark'
import { Photo } from './photo'
import styles from './sheets.module.css'

export function FilmSheet({ sheet }: { sheet: SheetOf<'film'> }) {
  return (
    <>
      <Pressed as="h2" className={styles.word}>
        {siteCopy.pressed.film}
      </Pressed>
      {sheet.photo ? <Photo photo={sheet.photo} alt="" className={styles.still} /> : null}
      {sheet.note ? <p className={styles.aside}>{sheet.note}</p> : null}
      <ul className={styles.rows}>
        {sheet.items.map(({ title, length, url, ad }) => {
          const row = (
            <>
              <span>
                {title}
                {ad ? <AdMark /> : null}
              </span>
              <span>{length}</span>
            </>
          )
          return <li key={title}>{url ? <OutLink href={url}>{row}</OutLink> : <div>{row}</div>}</li>
        })}
      </ul>
    </>
  )
}
