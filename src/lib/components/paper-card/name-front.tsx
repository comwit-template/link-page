import { fullTitle, type FrontView } from '@/lib/site'
import { OutLink } from '@/lib/components/out-link'
import { emWidth } from './fit'
import styles from './paper-card.module.css'
import { Pressed } from './pressed'

/** 이름을 눌러 찍은 앞면. 관리자의 미리 보기도 이 화면을 그대로 쓴다. */
export function NameFront({ front, action, children }: { front: FrontView; action?: React.ReactNode; children?: React.ReactNode }) {
  const { title, type } = front
  const size = {
    '--tall': Math.max(emWidth(title.first, type), emWidth(title.second, type)),
    '--wide': emWidth(fullTitle(title), type),
  } as React.CSSProperties
  return (
    <div className={styles.name}>
      <p className={styles.job}>{front.job}</p>
      {front.mark ? <p className={styles.mark}>{front.mark}</p> : null}
      <Pressed as="h1" className={styles.title} style={size}>
        <span>{title.first}</span> {title.second ? <span>{title.second}</span> : null}
      </Pressed>
      {children}
      <div className={styles.lines}>
        <p className={styles.person}>{front.name}</p>
        <ul>
          {front.contacts.map(({ kind, label, value, href }) => (
            <li key={kind}>
              {href ? (
                <OutLink href={href} aria-label={value === label ? label : `${label} ${value}`}>
                  {value}
                </OutLink>
              ) : (
                value
              )}
            </li>
          ))}
        </ul>
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  )
}
