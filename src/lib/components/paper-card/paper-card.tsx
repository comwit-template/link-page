'use client'

import { useEffect, useState } from 'react'
import type { TypeKind } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './paper-card.module.css'

/** 뒤집는 시간(paper-card.module.css)보다 조금 길게. */
const TURN = 800

/**
 * 두꺼운 종이 카드 한 장. 휴대폰에서는 세로(5:9), 넓은 화면에서는 명함 그대로 가로(9:5)로 놓는다.
 * 크기는 부르는 쪽에서 폭으로 정한다. 뒷면을 넣으면 뒤집힌다.
 */
export function PaperCard({
  edge,
  type,
  turned = false,
  back,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  edge: string
  type: TypeKind
  turned?: boolean
  back?: React.ReactNode
}) {
  // 뒤집는 동안에만 입체로 그린다. 아이폰 사파리는 입체로 둔 카드 안의 옆으로 넘기는 목록을 그리지 않는다.
  const [isDeep, setDeep] = useState(turned)
  if (turned && !isDeep) setDeep(true)
  useEffect(() => {
    if (turned || !isDeep) return
    const timer = setTimeout(() => setDeep(false), TURN)
    return () => clearTimeout(timer)
  }, [turned, isDeep])
  return (
    <div
      {...props}
      className={cn(styles.card, className)}
      data-type={type}
      data-turned={turned}
      data-deep={isDeep}
      style={{ ...props.style, '--edge': edge } as React.CSSProperties}
    >
      <span className={styles.shade} />
      <div className={styles.turn}>
        <div className={styles.front} inert={turned}>
          <div className={styles.ink}>{children}</div>
        </div>
        {back && isDeep ? (
          <div className={styles.back} inert={!turned}>
            <div className={styles.ink}>{back}</div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
