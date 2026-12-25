import { model, query } from '@comwit/state'
import type { CardPage } from '@/lib/site'
import { firstHand, handApi } from '../source'
import { readKept, writeKept } from './kept'
import type { HandState } from './types'

export const hand = model<HandState>({
  cards: query<CardPage[] | null>({
    initialData: firstHand,
    async queryFn() {
      try {
        const cards = await handApi.find()
        // 로그아웃했으면 남겨 둔 것도 지운다.
        writeKept(cards)
        return cards
      } catch (error) {
        const kept = readKept()
        if (kept) return kept
        throw error
      }
    },
  }),
  picked: null,
  isKept: false,
})
