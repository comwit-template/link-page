'use client'

import type { CardPage, Sheet } from '@/lib/site'
import { FilmSheet } from './film-sheet'
import { MeetSheet } from './meet-sheet'
import { NoteSheet } from './note-sheet'
import styles from './sheets.module.css'
import { ShopSheet } from './shop-sheet'
import { WorksSheet } from './works-sheet'

/** 카드를 새로 만들 때는 `src/lib/site` 의 이름과 여기에 한 줄씩 넣는다. 순서와 켜고 끄기는 앞면이 정한다. */
export function SheetFront({
  sheet,
  page,
  action,
}: {
  sheet: Sheet
  page: CardPage
  action: React.ReactNode
}) {
  return (
    <div className={styles.sheet} data-kind={sheet.kind}>
      {sheet.kind === 'note' ? <NoteSheet sheet={sheet} /> : null}
      {sheet.kind === 'works' ? <WorksSheet sheet={sheet} /> : null}
      {sheet.kind === 'shop' ? <ShopSheet sheet={sheet} /> : null}
      {sheet.kind === 'film' ? <FilmSheet sheet={sheet} /> : null}
      {sheet.kind === 'meet' ? <MeetSheet sheet={sheet} page={page} /> : null}
      <div className={styles.action}>{action}</div>
    </div>
  )
}
