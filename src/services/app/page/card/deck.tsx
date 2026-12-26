'use client'

import { useState } from 'react'
import { RotateCcwIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { NameFront, PaperCard } from '@/lib/components/paper-card'
import { OutLink } from '@/lib/components/out-link'
import { siteCopy, won, type CardPage } from '@/lib/site'
import { CardBack } from '@/services/app/_components'
import styles from './deck.module.css'
import { Footer } from './footer'
import { SheetFront } from './sheets'
import { TopBar } from './top-bar'
import { useDeck } from './use-deck'

/** 쌓인 카드가 똑바르지 않게 조금씩 어긋난다: [옆으로 밀린 px, 돌아간 각도]. */
const LOOSE = [
  [0, 0],
  [3, 0.3],
  [-4, -0.28],
  [5, 0.16],
  [-2, -0.42],
  [3, 0.24],
  [-3, -0.12],
  [4, 0.34],
  [0, 0],
]
/** 마지막 카드를 넘겨도 묶음이 남아 있게 맨 아래에 까는 빈 카드. */
const BLANK = 3

const loose = (index: number) => {
  const [x, turn] = LOOSE[index % LOOSE.length]
  return { '--i': index, '--x': `${x}px`, '--r': `${turn}deg` } as React.CSSProperties
}

export function Deck({ page }: { page: CardPage }) {
  const count = page.sheets.length + 1
  const { root, current, goTo } = useDeck(count)
  const [turned, setTurned] = useState<number | null>(null)
  const { edge, type } = page

  const feature = page.sheets.find((sheet) => sheet.kind === 'works' || sheet.kind === 'shop')
  const meeting = page.sheets.findIndex((sheet) => sheet.kind === 'meet')
  const work = feature?.kind === 'works' ? feature.items[0] : null
  const product = feature?.kind === 'shop' ? feature.items[0] : null
  const inquiry = meeting >= 0 && (
    <Button variant="plain" size="none" className={styles.inquiry} onClick={() => goTo(meeting + 1)}>
      일정 문의
    </Button>
  )
  const names = [page.label, ...page.sheets.map(({ kind }) => siteCopy.cards[kind])]
  const card = (index: number, front: (action: React.ReactNode) => React.ReactNode) => {
    const isTurned = turned === index && current === index
    const flip = () => {
      if (current !== index) goTo(index)
      setTurned(isTurned ? null : index)
    }
    const flipButton = (label: string, text: string) => (
      <Button variant="plain" size="none" className={styles.flip} onClick={flip} aria-label={label}>
        <RotateCcwIcon />
        {text}
      </Button>
    )
    return (
      <PaperCard
        key={index}
        data-sheet={index}
        edge={edge}
        type={type}
        turned={isTurned}
        className={styles.sheet}
        style={loose(index)}
        role="group"
        aria-label={`${names[index]} 카드`}
        // 뒷면은 넘겨 볼 카드에만 그린다.
        back={
          current === index ? (
            <CardBack
              card={page}
              action={<div className={styles.turnBack}>{flipButton('앞면으로 뒤집기', '앞면')}</div>}
            />
          ) : null
        }
        onFocusCapture={() => {
          if (current !== index) goTo(index)
        }}
        onClick={(event) => {
          // 단추나 링크, 옮기려고 긁은 글자가 아니면 종이를 누른 것으로 보고 뒤집는다.
          // 시트와 사진 창은 카드 밖에 그려지지만 누른 신호는 여기까지 올라온다.
          const target = event.target as Element
          const isPaper = event.currentTarget.contains(target) && !target.closest('a, button')
          if (isPaper && !getSelection()?.toString()) flip()
        }}
      >
        {front(
          <div className={styles.tools}>
            {index > 0 && page.sheets[index - 1].kind === 'works' && inquiry}
            {flipButton('명함 QR 보기', 'QR 공유')}
            <OutLink className={styles.save} href={`${page.path}/contact.vcf`}>
              연락처 저장
            </OutLink>
          </div>,
        )}
      </PaperCard>
    )
  }

  return (
    <>
      <main ref={root} className={styles.deck} style={{ '--n': count } as React.CSSProperties}>
        <div className={styles.stage}>
          <TopBar choices={page.choices} />
          <div className={styles.stack}>
            {card(0, (action) => (
              <NameFront front={page} action={action}>
                {feature || inquiry ? (
                  <div className={styles.preview}>
                    {work ? (
                      <img src={work.photo.thumb || work.photo.url} alt="" width={80} height={100} />
                    ) : null}
                    <div>
                      {work ? <p><strong>{work.title}</strong>{work.detail && ` · ${work.detail}`}</p> : null}
                      {product ? <p><strong>{product.name}</strong> · {won(product.price)}</p> : null}
                      {feature ? (
                        <Button variant="plain" size="none" onClick={() => goTo(page.sheets.indexOf(feature) + 1)}>
                          {work ? '작업 보기' : '상품과 가격 보기'}
                        </Button>
                      ) : null}
                      {inquiry}
                    </div>
                  </div>
                ) : null}
              </NameFront>
            ))}
            {page.sheets.map((sheet, index) =>
              card(index + 1, (action) => <SheetFront sheet={sheet} page={page} action={action} />),
            )}
            {Array.from({ length: BLANK }, (_, index) => (
              <PaperCard
                key={`blank-${index}`}
                edge={edge}
                type={type}
                className={styles.blank}
                style={loose(count + index)}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </main>
      <Footer page={page} />
    </>
  )
}
