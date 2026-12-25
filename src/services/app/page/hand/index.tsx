'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { useHand } from '@/services/app/state/hand'
import styles from './hand.module.css'
import { HandCard } from './hand-card'
import { HandChoices } from './hand-choices'

/** 주인이 명함을 건네는 화면. 누구에게 건넬지 고르면 그 앞면의 QR 이 나온다. */
export default function Hand() {
  const hand = useHand((state) => ({
    cards: state.cards.load(),
    picked: state.picked,
    isKept: state.isKept,
    actions: state.actions,
  }))
  const cards = hand.cards.data
  const { actions } = hand
  const hasCards = Boolean(cards)
  useEffect(() => {
    if (hasCards) void actions.keep()
  }, [actions, hasCards])

  if (!cards)
    return (
      <main className={styles.page}>
        <div className={styles.shut} aria-busy={hand.cards.isLoading}>
          {hand.cards.isLoading ? null : (
            <>
              <h1>주인만 여는 화면이에요</h1>
              <p>관리자에 로그인한 휴대폰에서 다시 열어 주세요.</p>
              <Link href="/">명함 보기</Link>
            </>
          )}
        </div>
      </main>
    )

  // PC 에서는 고르기 전에도 오른쪽에 첫 명함을 펴 둔다.
  const picked = cards.find(({ key }) => key === hand.picked)
  const shown = picked ?? cards[0]
  return (
    <main className={styles.page} data-picked={Boolean(picked)}>
      <header className={styles.bar}>
        <Link href="/" className={styles.back}>
          <ArrowLeftIcon />내 명함
        </Link>
        {picked ? (
          <Button variant="plain" size="none" className={styles.again} onClick={() => actions.pick(null)}>
            <ArrowLeftIcon />
            다른 앞면
          </Button>
        ) : null}
        {hand.isKept ? <p role="status">인터넷이 끊겨도 열려요</p> : null}
      </header>
      <section className={styles.choose}>
        <h1>누구에게 건넬까요?</h1>
        <HandChoices cards={cards} shown={shown} onPick={actions.pick} />
      </section>
      <section className={styles.show} aria-label={`${shown.label}에게 건넬 명함`}>
        <HandCard key={shown.key} card={shown} />
      </section>
    </main>
  )
}
