import { useEffect, useRef, useState } from 'react'

/** 손을 떼고 이만큼 조용하면 가까운 카드에 맞춘다. */
const QUIET = 120
/** 이만큼만 넘겨도 다음 카드로 간다. */
const ENOUGH = 0.12

/**
 * 화면을 내리는 만큼 맨 위 카드가 위로 빠지고 다음 카드가 올라온다. 움직임은 `--p`(넘긴 장수) 하나로
 * CSS 가 그린다. 손을 떼면 한 장에 딱 맞춘다. 움직임을 줄인 기기에서는 카드를 차례로 늘어놓으므로 쓰지 않는다.
 */
export function useDeck(count: number) {
  const root = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const deck = root.current
    if (!deck || count < 2) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let timer: ReturnType<typeof setTimeout>
    let isTouching = false
    let resting = 0

    const measure = () => {
      const top = deck.getBoundingClientRect().top + scrollY
      const step = (deck.offsetHeight - (deck.firstElementChild as HTMLElement).offsetHeight) / (count - 1)
      const raw = step > 0 ? (scrollY - top) / step : 0
      return { top, step, raw, turned: Math.min(Math.max(raw, 0), count - 1) }
    }
    const settle = () => {
      const { top, step, raw, turned } = measure()
      if (still.matches || isTouching || raw > count - 1 || raw < 0) return
      const moved = turned - resting
      const target =
        Math.abs(moved) < ENOUGH ? resting : moved > 0 ? Math.ceil(turned - ENOUGH) : Math.floor(turned + ENOUGH)
      resting = target
      if (Math.abs(turned - target) * step > 1) scrollTo({ top: top + target * step, behavior: 'smooth' })
    }
    const paint = () => {
      frame = 0
      if (still.matches) return
      const { turned } = measure()
      deck.style.setProperty('--p', turned.toFixed(4))
      setCurrent(Math.round(turned))
    }
    const wait = () => {
      clearTimeout(timer)
      timer = setTimeout(settle, QUIET)
    }
    const follow = () => {
      frame ||= requestAnimationFrame(paint)
      wait()
    }
    const press = () => {
      isTouching = true
    }
    const release = () => {
      isTouching = false
      wait()
    }

    paint()
    resting = Math.round(measure().turned)
    addEventListener('scroll', follow, { passive: true })
    addEventListener('resize', follow)
    addEventListener('touchstart', press, { passive: true })
    addEventListener('touchend', release, { passive: true })
    addEventListener('touchcancel', release, { passive: true })
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      removeEventListener('scroll', follow)
      removeEventListener('resize', follow)
      removeEventListener('touchstart', press)
      removeEventListener('touchend', release)
      removeEventListener('touchcancel', release)
    }
  }, [count])

  /** 키보드로 아래 카드의 단추에 닿았을 때 그 카드를 맨 위로 올린다. */
  function goTo(index: number) {
    const deck = root.current
    if (!deck || count < 2) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(index)
      deck.querySelector<HTMLElement>(`[data-sheet="${index}"]`)?.scrollIntoView({ block: 'center' })
      return
    }
    const top = deck.getBoundingClientRect().top + scrollY
    const step = (deck.offsetHeight - (deck.firstElementChild as HTMLElement).offsetHeight) / (count - 1)
    scrollTo({ top: top + index * step, behavior: 'smooth' })
  }

  return { root, current, goTo }
}
