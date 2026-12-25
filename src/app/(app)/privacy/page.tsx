import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import Privacy from '@/services/app/page/privacy'

export const metadata: Metadata = buildMetadata({ title: '개인정보 안내', path: '/privacy' })

export default function Page() {
  return <Privacy />
}
