'use client'

import { SiteDraft } from '@/services/admin/_components'
import { SiteForm } from './site-form'

export default function Site() {
  return (
    <SiteDraft title="연락처와 카드" width="4xl">
      {(draft, change) => <SiteForm draft={draft} onChange={change} />}
    </SiteDraft>
  )
}
