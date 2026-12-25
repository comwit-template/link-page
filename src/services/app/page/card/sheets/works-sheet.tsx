'use client'

import { useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Pressed } from '@/lib/components/paper-card'
import { siteCopy, type SheetOf } from '@/lib/site'
import { Photo } from './photo'
import styles from './sheets.module.css'
import { WorkViewer } from './work-viewer'

export function WorksSheet({ sheet }: { sheet: SheetOf<'works'> }) {
  const strip = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  function slide(direction: 1 | -1) {
    const list = strip.current
    if (list) list.scrollBy({ left: direction * (list.firstElementChild as HTMLElement).offsetWidth, behavior: 'smooth' })
  }

  return (
    <>
      <div className={styles.head}>
        <Pressed as="h2" className={styles.word}>
          {siteCopy.pressed.works}
        </Pressed>
        <div className={styles.arrows}>
          <Button variant="plain" size="none" aria-label="앞 작업" onClick={() => slide(-1)}>
            <ArrowLeftIcon />
          </Button>
          <Button variant="plain" size="none" aria-label="다음 작업" onClick={() => slide(1)}>
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
      <ul ref={strip} className={styles.strip}>
        {sheet.items.map((item, index) => (
          <li key={item.title + index}>
            <Button variant="plain" size="none" onClick={() => setOpen(index)}>
              <Photo photo={item.photo} alt="" small />
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </Button>
          </li>
        ))}
      </ul>
      <WorkViewer items={sheet.items} index={open} onChange={setOpen} />
    </>
  )
}
