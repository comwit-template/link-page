'use client'

import { useParams } from 'next/navigation'
import { useCard } from '@/services/app/state/card'
import { Deck } from './deck'
import { NoCard } from './no-card'

/** 첫 화면과 앞면마다의 주소가 함께 쓴다. 주소가 비면 고를 수 있는 앞면 중 맨 앞의 것이 나온다. */
export default function CardScreen() {
  const { slug = '' } = useParams<{ slug?: string }>()
  const card = useCard((state) => ({ page: state.page.suspend(slug) }))
  if (!card.page.data) return <NoCard />
  return <Deck key={card.page.data.path} page={card.page.data} />
}
