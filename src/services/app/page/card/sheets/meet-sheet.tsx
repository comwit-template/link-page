'use client'

import { useState } from 'react'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Pressed } from '@/lib/components/paper-card'
import { OutLink } from '@/lib/components/out-link'
import { siteCopy, type CardPage, type SheetOf } from '@/lib/site'
import { MeetForm } from './meet-form'
import styles from './sheets.module.css'

export function MeetSheet({ sheet, page }: { sheet: SheetOf<'meet'>; page: CardPage }) {
  const [mode, setMode] = useState<number | null>(null)
  return (
    <>
      <Pressed as="h2" className={styles.word}>
        {siteCopy.pressed.meet}
      </Pressed>
      <div className={styles.week}>
        <ul aria-label="만날 수 있는 요일">
          {siteCopy.days.map((day, index) =>
            sheet.days[index] ? (
              <li key={day}>{day}</li>
            ) : (
              <li key={day} aria-hidden="true">
                <Pressed>{day}</Pressed>
              </li>
            ),
          )}
        </ul>
        {sheet.note ? <p>{sheet.note}</p> : null}
      </div>
      <ul className={styles.rows}>
        {sheet.modes.map(({ name, detail }, index) => {
          const row = (
            <>
              <span>{name}</span>
              <span>
                {detail}
                <ArrowRightIcon />
              </span>
            </>
          )
          return (
            <li key={name}>
              {sheet.url ? (
                <OutLink href={sheet.url}>{row}</OutLink>
              ) : (
                <Button variant="plain" size="none" onClick={() => setMode(index)}>
                  {row}
                </Button>
              )}
            </li>
          )
        })}
      </ul>
      <MeetForm sheet={sheet} page={page} mode={mode} onMode={setMode} />
    </>
  )
}
