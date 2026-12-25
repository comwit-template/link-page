'use client'

import { NameFront, PaperCard } from '@/lib/components/paper-card'
import { viewFront, type Face, type SiteContent } from '@/lib/site'
import styles from './faces.module.css'

/** 고치는 대로 바로 바뀌는 명함. 받는 사람이 보는 것과 같은 화면으로 그린다. */
export function FacePreview({ content, face }: { content: SiteContent; face: Face }) {
  const front = viewFront(content, face)
  return (
    <div className={styles.preview} aria-label="미리 보기" role="group" inert>
      <PaperCard edge={face.edge} type={face.type} className={styles.wide}>
        <NameFront front={front} />
      </PaperCard>
      <PaperCard edge={face.edge} type={face.type} className={styles.tall}>
        <NameFront front={front} />
      </PaperCard>
    </div>
  )
}
