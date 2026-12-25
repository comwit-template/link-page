import type { MetadataRoute } from 'next'

/**
 * 검색에 나오지 않는 앞면의 주소는 여기에 적지 않는다. 이 파일은 누구나 볼 수 있어서 적는 순간 알려진다.
 * 그 앞면은 화면에 붙인 noindex 로 막고, 로봇이 그 표시를 읽어야 하므로 길을 막지 않는다.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' } }
}
