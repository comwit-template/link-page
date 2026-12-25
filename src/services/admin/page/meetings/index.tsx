'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminMeeting } from '@/services/admin/state/meeting'

export default function Meetings() {
  const meeting = useAdminMeeting((state) => ({
    list: state.list.load({ answered: state.answered, page: state.page }),
    answered: state.answered,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const { items, keepDays, page, totalPages } = meeting.list.data
  return (
    <AdminPage width="4xl">
      <AdminPageHeader
        title="약속 쪽지"
        description={`남긴 날부터 ${keepDays}일이 지나면 저절로 지워져요.`}
      />
      <SegmentedControl<'waiting' | 'answered' | null>
        aria-label="쪽지 고르기"
        value={meeting.answered === null ? null : meeting.answered ? 'answered' : 'waiting'}
        onValueChange={(value) => meeting.actions.filter(value === null ? null : value === 'answered')}
        options={[
          { label: '답할 쪽지', value: 'waiting' },
          { label: '답한 쪽지', value: 'answered' },
          { label: '전체', value: null },
        ]}
      />
      {meeting.list.isLoading ? (
        <Skeleton className="h-[420px] w-full rounded-card" />
      ) : meeting.list.isError ? (
        <EmptyState title="쪽지를 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={meeting.list.isFetching}
        >
          {items.map((item) => (
            <li key={item.id} className="grid gap-3 p-5 sm:grid-cols-[1fr_auto] sm:p-6">
              <div className="min-w-0 space-y-1">
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <strong className="text-title-md">{item.name}</strong>
                  <span className="text-body [overflow-wrap:anywhere]">{item.contact}</span>
                </p>
                <p className="text-body-sm text-muted-foreground">
                  {item.mode}, {item.day} · {item.faceLabel} · {item.createdLabel}
                </p>
                {item.memo ? (
                  <p className="pt-1 text-body whitespace-pre-line [overflow-wrap:anywhere]">{item.memo}</p>
                ) : null}
              </div>
              <div className="flex items-start gap-1">
                <Button
                  variant="outline"
                  size="lg"
                  disabled={meeting.isSaving}
                  onClick={() => meeting.actions.setAnswered(item, !item.answered)}
                >
                  {item.answered ? '다시 답하기' : '답했어요'}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 text-muted-foreground"
                  aria-label={`${item.name} 쪽지 지우기`}
                  disabled={meeting.isSaving}
                  onClick={() => meeting.actions.remove(item)}
                >
                  <Trash2Icon />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={meeting.answered === false ? '답할 쪽지가 없어요' : '아직 쪽지가 없어요'} />
      )}
      <Pager page={page} totalPages={totalPages} onChange={meeting.actions.setPage} />
    </AdminPage>
  )
}
