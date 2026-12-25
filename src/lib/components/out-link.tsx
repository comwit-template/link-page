/**
 * 사이트 밖이나 파일로 가는 링크. 전화와 메일은 그 자리에서, 다른 사이트는 새 창에서 연다.
 * 사이트 안의 화면으로 갈 때는 next/link 를 쓴다.
 */
export function OutLink({ href, ...props }: React.ComponentProps<'a'> & { href: string }) {
  const isSite = href.startsWith('https://')
  return (
    // oxlint-disable-next-line custom/no-anchor-tag -- 바깥 주소, 전화, 메일, 연락처 파일만 받는다
    <a
      href={href}
      target={isSite ? '_blank' : undefined}
      rel={isSite ? 'noopener noreferrer' : undefined}
      {...props}
    />
  )
}
