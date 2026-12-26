'use client'

import { useMemo } from 'react'
import { Button } from '@/lib/components/ui/button'
import { OutLink } from '@/lib/components/out-link'
import { qrPath } from '@/lib/qr'
import type { CardPage } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './card-back.module.css'
import { shareCard, shareContact } from './share-card'
import { useOrigin } from './use-origin'

/** 뒷면. QR 은 받은 사람이 여는 주소이고, 연락처 파일에는 이 앞면에 켜 둔 것만 들어간다. */
export function CardBack({
  card,
  handing = false,
  action,
}: {
  card: CardPage
  /** 주인이 건넬 때는 QR 을 크게 하고, 연락처를 파일로 보낸다. */
  handing?: boolean
  action?: React.ReactNode
}) {
  const origin = useOrigin()
  const url = origin + card.path
  const qr = useMemo(() => (origin ? qrPath(url) : null), [origin, url])
  const saved = card.contacts.map(({ label }) => label).join(', ')
  return (
    <div className={cn(styles.back, handing && styles.handing)}>
      {qr ? (
        // 카메라가 읽으려면 둘레에 네 칸의 빈자리가 있어야 한다.
        <svg
          className={styles.qr}
          viewBox={`-4 -4 ${qr.size + 8} ${qr.size + 8}`}
          role="img"
          aria-label={`${card.label} 명함 QR`}
          shapeRendering="crispEdges"
        >
          <path d={qr.path} fill="currentColor" />
        </svg>
      ) : (
        <span className={styles.qr} />
      )}
      <div className={styles.side}>
        <p className={styles.save}>{card.saveAs}</p>
        {/* 도메인이 길면 가운데를 줄이고 앞면마다 다른 끝은 남긴다. */}
        <p className={styles.address}>
          <span>{origin.replace(/^https?:\/\//, '')}</span>
          <span>{card.path}</span>
        </p>
        <div className={styles.buttons}>
          {handing ? (
            <>
              <Button variant="plain" size="none" className={styles.solid} onClick={() => shareCard(card)}>
                명함 링크 공유
              </Button>
              <Button variant="plain" size="none" className={styles.line} onClick={() => shareContact(card)}>
                연락처 파일 공유
              </Button>
            </>
          ) : (
            <>
              <OutLink href={`${card.path}/contact.vcf`} className={styles.solid}>
                연락처 저장
              </OutLink>
              <Button variant="plain" size="none" className={styles.line} onClick={() => shareCard(card)}>
                명함 링크 공유
              </Button>
            </>
          )}
        </div>
        {saved ? <p className={styles.saved}>저장 항목 · {saved}</p> : null}
      </div>
      {action}
    </div>
  )
}
