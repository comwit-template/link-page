import type { Metadata } from 'next'
import { fullTitle } from '@/lib/site'
import { buildMetadata } from '@/lib/seo'
import { cardApi } from '@/services/app/state/source'

/** 메신저에 보낼 때 나오는 제목도 앞면마다 다르다. 고를 수 없는 앞면은 검색에 나오지 않게 한다. */
export async function cardMetadata(slug: string): Promise<Metadata> {
  const page = await cardApi.find(slug)
  if (!page) return { title: '없는 명함', robots: { index: false, follow: false } }
  const title = page.name === fullTitle(page.title) ? page.name : `${fullTitle(page.title)}, ${page.name}`
  // 첫 화면과 맨 앞 앞면은 같은 내용이라 첫 화면을 대표로 둔다.
  const path = page.choices[0]?.current ? '/' : page.path
  return {
    ...buildMetadata({ title, description: page.job || page.name, path, ogImage: page.shareImage, hidden: !page.listed }),
    title: { absolute: title },
  }
}
