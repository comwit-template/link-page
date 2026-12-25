import { config } from '@/server/config'
import { cardApi } from '@/services/app/state/source'
import { vcard, vcardName } from '@/lib/vcard'

/**
 * 연락처 파일. 메신저 안의 브라우저는 화면에서 만든 파일을 내려받지 못하므로 주소로 연다.
 * 아이폰 사파리는 바로 연락처를 띄우고, 안드로이드는 받은 뒤 연락처 앱으로 연다.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const card = await cardApi.find((await params).slug)
  if (!card) return new Response('없는 명함이에요.', { status: 404 })
  const origin = config.SITE_URL ?? new URL(request.url).origin
  return new Response(vcard(card, origin), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `inline; filename="contact.vcf"; filename*=UTF-8''${encodeURIComponent(vcardName(card))}`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
