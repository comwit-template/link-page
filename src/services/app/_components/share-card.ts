import { copyText } from '@/lib/copy-text'
import { fullTitle, type CardPage } from '@/lib/site'
import { vcard, vcardName } from '@/lib/vcard'

const closed = (error: unknown) => error instanceof DOMException && error.name === 'AbortError'

/** 휴대폰에서는 보낼 앱을 고르고, 안 되면 주소를 복사한다. */
export async function shareCard(card: CardPage) {
  const url = location.origin + card.path
  if (navigator.share) {
    const done = await navigator.share({ title: fullTitle(card.title), url }).then(() => true, closed)
    if (done) return
  }
  await copyText(url, '명함 링크를 복사했습니다.')
}

/** 주소 대신 연락처 파일을 보낸다. 인터넷이 없어도 가까운 기기로 보낼 수 있다. */
export async function shareContact(card: CardPage) {
  const file = new File([vcard(card, location.origin)], vcardName(card), { type: 'text/vcard' })
  if (navigator.canShare?.({ files: [file] })) {
    const done = await navigator.share({ files: [file] }).then(() => true, closed)
    if (done) return
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
}
