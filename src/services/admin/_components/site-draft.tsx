'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { toast } from '@/lib/components/ui/toast'
import { siteContentSchema, type SiteContent } from '@/lib/site'
import { useAdminSite } from '@/services/admin/state/site'
import { AdminPage } from './admin-page'
import { AdminPageHeader } from './admin-page-header'

type Change = (change: (current: SiteContent) => SiteContent) => void

/** 명함 내용을 고치는 두 화면이 함께 쓰는 틀. 불러오고, 확인하고, 저장한다. */
export function SiteDraft({
  title,
  width,
  children,
}: {
  title: string
  width: '4xl' | '6xl'
  children(draft: SiteContent, change: Change): React.ReactNode
}) {
  const site = useAdminSite((state) => ({ content: state.content.load() }))
  return (
    <AdminPage width={width}>
      {site.content.isLoading ? (
        <Skeleton className="h-[720px] w-full rounded-card" />
      ) : site.content.data ? (
        <DraftForm title={title} content={site.content.data}>
          {children}
        </DraftForm>
      ) : (
        <EmptyState
          title="명함 내용을 불러오지 못했어요"
          description="견본을 아직 옮기지 않았다면 AI에게 “견본을 관리자로 옮겨 줘”라고 말해 주세요."
        />
      )}
    </AdminPage>
  )
}

function DraftForm({
  title,
  content,
  children,
}: {
  title: string
  content: SiteContent
  children(draft: SiteContent, change: Change): React.ReactNode
}) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse(draft)
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title={title} action={saveButton} />
      {children(draft, setDraft)}
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
