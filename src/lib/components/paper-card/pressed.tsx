import { cn } from '@/lib/utils'
import styles from './paper-card.module.css'

/** 잉크 없이 종이에 눌러 찍은 글자. 크기는 부르는 쪽에서 정한다. */
export function Pressed({
  as: Tag = 'span',
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: 'span' | 'h1' | 'h2' }) {
  return <Tag className={cn(styles.pressed, className)} {...props} />
}
