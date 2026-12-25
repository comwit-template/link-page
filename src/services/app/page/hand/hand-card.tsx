'use client'

import { useEffect, useState } from 'react'
import { NameFront, PaperCard } from '@/lib/components/paper-card'
import type { CardPage } from '@/lib/site'
import { CardBack } from '@/services/app/_components'
import styles from './hand.module.css'

/** 고른 명함. 앞면으로 나왔다가 상대가 찍을 수 있게 뒤집힌다. 누르면 다시 앞면을 본다. */
export function HandCard({ card }: { card: CardPage }) {
  const [turned, setTurned] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setTurned(true), 420)
    return () => clearTimeout(timer)
  }, [])
  return (
    <>
      <PaperCard
        edge={card.edge}
        type={card.type}
        turned={turned}
        className={styles.card}
        role="group"
        aria-label={`${card.label}에게 건네는 명함`}
        back={<CardBack card={card} handing />}
        onClick={(event) => {
          if (!(event.target as Element).closest('a, button')) setTurned(!turned)
        }}
      >
        <NameFront front={card} />
      </PaperCard>
      <p className={styles.reach}>
        {card.listed
          ? '첫 화면에서 고를 수 있고 검색에도 나와요.'
          : '검색에는 나오지 않아요. 주소를 아는 사람은 누구나 볼 수 있어요.'}
      </p>
    </>
  )
}
