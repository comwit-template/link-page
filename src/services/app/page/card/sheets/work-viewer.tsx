'use client'

import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/lib/components/ui/dialog'
import { OutLink } from '@/lib/components/out-link'
import type { SheetOf } from '@/lib/site'
import { Photo } from './photo'
import styles from './work-viewer.module.css'

export function WorkViewer({
  items,
  index,
  onChange,
}: {
  items: SheetOf<'works'>['items']
  index: number | null
  onChange(index: number | null): void
}) {
  const item = index === null ? null : items[index]
  const move = (by: number) => onChange(((index ?? 0) + by + items.length) % items.length)
  return (
    <Dialog open={item !== null} onOpenChange={(open) => !open && onChange(null)}>
      {item ? (
        <DialogContent
          className={styles.viewer}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') move(1)
            if (event.key === 'ArrowLeft') move(-1)
          }}
        >
          <Photo key={item.photo.url} photo={item.photo} alt={`${item.title}, ${item.detail}`} />
          <div className={styles.text}>
            <DialogTitle className={styles.title}>{item.title}</DialogTitle>
            <DialogDescription className={styles.detail}>{item.detail}</DialogDescription>
            {item.url ? (
              <OutLink href={item.url} className={styles.more}>
                더 보기
              </OutLink>
            ) : null}
            <div className={styles.arrows}>
              <Button variant="plain" size="none" aria-label="앞 작업" onClick={() => move(-1)}>
                <ArrowLeftIcon />
              </Button>
              <Button variant="plain" size="none" aria-label="다음 작업" onClick={() => move(1)}>
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  )
}
