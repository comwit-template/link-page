'use client'

import { Pressed } from '@/lib/components/paper-card'
import { OutLink } from '@/lib/components/out-link'
import { siteCopy, won, type SheetOf } from '@/lib/site'
import { AdMark } from './ad-mark'
import styles from './sheets.module.css'

export function ShopSheet({ sheet }: { sheet: SheetOf<'shop'> }) {
  return (
    <>
      <Pressed as="h2" className={styles.word}>
        {siteCopy.pressed.shop}
      </Pressed>
      <div className={styles.goods}>
        <ul className={styles.rows}>
          {sheet.items.map(({ name, price, url, ad }) => {
            const row = (
              <>
                <span>
                  {name}
                  {ad ? <AdMark /> : null}
                </span>
                <span>{won(price)}</span>
              </>
            )
            return <li key={name}>{url ? <OutLink href={url}>{row}</OutLink> : <div>{row}</div>}</li>
          })}
        </ul>
        {sheet.url ? (
          <OutLink href={sheet.url} className={styles.all}>
            가게 전체 보기
          </OutLink>
        ) : null}
      </div>
    </>
  )
}
