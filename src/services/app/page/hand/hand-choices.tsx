'use client'

import { Button } from '@/lib/components/ui/button'
import { Pressed } from '@/lib/components/paper-card'
import { emWidth } from '@/lib/components/paper-card/fit'
import { fullTitle, type CardPage, type FaceKey } from '@/lib/site'
import card from '@/lib/components/paper-card/paper-card.module.css'
import { cn } from '@/lib/utils'
import styles from './hand.module.css'

/** 앞면 세 장을 겹쳐 놓고 윗부분만 보인다. 누르면 그 명함을 꺼낸다. */
export function HandChoices({
  cards,
  shown,
  onPick,
}: {
  cards: CardPage[]
  shown: CardPage
  onPick(key: FaceKey): void
}) {
  return (
    <ul className={styles.choices}>
      {cards.map((item) => (
        <li key={item.key}>
          <Button
            variant="plain"
            size="none"
            className={cn(card.card, styles.choice)}
            data-type={item.type}
            aria-pressed={item === shown}
            style={{ '--edge': item.edge, '--em': emWidth(fullTitle(item.title), item.type) } as React.CSSProperties}
            onClick={() => onPick(item.key)}
          >
            <span className={card.shade} />
            <span className={card.front}>
              <span className={card.ink}>
                <span className={styles.to}>{item.label}</span>
                <span className={styles.has}>{item.contacts.map(({ label }) => label).join(', ')}</span>
                <Pressed className={styles.who}>{fullTitle(item.title)}</Pressed>
              </span>
            </span>
          </Button>
        </li>
      ))}
    </ul>
  )
}
