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
          ? '첫 화면에 공개하며 검색 결과에도 나올 수 있습니다.'
          : '첫 화면에는 표시하지 않습니다. 링크를 아는 사람은 누구나 볼 수 있습니다.'}
      </p>
    </>
  )
}
