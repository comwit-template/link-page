import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    // 홈 화면에 두고 쓰는 사람은 주인이다. 누르면 바로 건네는 화면이 열린다.
    start_url: '/hand',
    display: 'standalone',
    background_color: '#efe9e4',
    theme_color: '#efe9e4',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
