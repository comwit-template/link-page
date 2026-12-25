'use client'

import { ArrowDownIcon, ArrowUpIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Switch } from '@/lib/components/ui/switch'
import { siteCopy, type Face } from '@/lib/site'
import { cn } from '@/lib/utils'

type Cards = Face['cards']

/** 겹치는 카드를 켜고 끄고 순서를 바꾼다. 이름 카드는 언제나 맨 위다. */
export function CardOrder({
  cards,
  onChange,
}: {
  cards: Cards
  onChange(cards: Cards): void
}) {
  function move(index: number, to: number) {
    const next = [...cards]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <ol className="divide-y divide-border border-y border-border">
      {cards.map((card, index) => {
        const name = siteCopy.cards[card.kind]
        return (
          <li key={card.kind} className="flex min-h-14 items-center gap-1">
            <Switch
              checked={card.on}
              aria-label={`${name} 보이기`}
              onCheckedChange={(on) =>
                onChange(cards.map((item, i) => (i === index ? { ...item, on } : item)))
              }
            />
            <span
              className={cn('ml-3 mr-auto text-body', !card.on && 'text-muted-foreground')}
            >
              {name}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={`${name} 위로`}
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowUpIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={`${name} 아래로`}
              disabled={index === cards.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowDownIcon />
            </Button>
          </li>
        )
      })}
    </ol>
  )
}
