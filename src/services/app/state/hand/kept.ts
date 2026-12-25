import { OWNER_KEY, type CardPage } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'

/** 건네는 앞면을 이 기기에 한 벌 남겨 둔다. 인터넷이 없는 곳에서도 QR 을 보여 줄 수 있다. */
const KEY = 'card:hand'

export function readKept(): CardPage[] | null {
  if (typeof window === 'undefined' || sampleSite) return null
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null') as CardPage[] | null
  } catch {
    return null
  }
}

export function writeKept(cards: CardPage[] | null) {
  if (sampleSite) return
  try {
    if (cards) {
      localStorage.setItem(KEY, JSON.stringify(cards))
      localStorage.setItem(OWNER_KEY, '1')
    } else {
      localStorage.removeItem(KEY)
      localStorage.removeItem(OWNER_KEY)
    }
  } catch {}
}
