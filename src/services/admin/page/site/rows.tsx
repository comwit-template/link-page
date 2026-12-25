'use client'

import { ArrowDownIcon, ArrowUpIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'

/** 더하고, 빼고, 순서를 바꾸는 줄. 작업, 가게, 영상, 약속이 함께 쓴다. */
export function Rows<T>({
  items,
  max,
  min = 0,
  name,
  blank,
  onChange,
  children,
}: {
  items: T[]
  max: number
  min?: number
  /** 예: 작업 */
  name: string
  blank: T
  onChange(items: T[]): void
  children(item: T, patch: (part: Partial<T>) => void): React.ReactNode
}) {
  function move(index: number, to: number) {
    const next = [...items]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <>
      <ol className="divide-y divide-border">
        {items.map((item, index) => (
          <li key={index} className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[1fr_auto]">
            {children(item, (part) => onChange(items.map((old, i) => (i === index ? { ...old, ...part } : old))))}
            <div className="flex items-start sm:pt-6">
              <Button variant="ghost" size="icon" aria-label={`${name} ${index + 1} 위로`} disabled={index === 0} onClick={() => move(index, index - 1)}>
                <ArrowUpIcon />
              </Button>
              <Button variant="ghost" size="icon" aria-label={`${name} ${index + 1} 아래로`} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>
                <ArrowDownIcon />
              </Button>
              <Button variant="ghost" size="icon" aria-label={`${name} ${index + 1} 빼기`} disabled={items.length <= min} onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <Trash2Icon />
              </Button>
            </div>
          </li>
        ))}
      </ol>
      {items.length < max ? (
        <Button variant="outline" onClick={() => onChange([...items, blank])}>
          {name} 추가
        </Button>
      ) : null}
    </>
  )
}
