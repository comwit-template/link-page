'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
  BottomSheetTitle,
} from '@/lib/components/ui/bottom-sheet'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { meetingSchema, siteCopy, type CardPage, type MeetingInput, type SheetOf } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useMeeting } from '@/services/app/state/meeting'
import styles from './meet-form.module.css'

const { consent, days } = siteCopy
type Errors = Partial<Record<keyof MeetingInput, string>>
const blank = { day: null as number | null, name: '', contact: '', memo: '', agreed: false }

export function MeetForm({
  sheet,
  page,
  mode,
  onMode,
}: {
  sheet: SheetOf<'meet'>
  page: CardPage
  mode: number | null
  onMode(mode: number | null): void
}) {
  const [draft, setDraft] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<MeetingInput | null>(null)
  const meeting = useMeeting((state) => ({ isSending: state.isSending, actions: state.actions }))
  /** 고친 칸의 안내는 바로 거둔다. */
  function change(part: Partial<typeof blank>) {
    setDraft((current) => ({ ...current, ...part }))
    setErrors((current) => ({ ...current, ...Object.fromEntries(Object.keys(part).map((key) => [key, undefined])) }))
  }

  function close() {
    onMode(null)
    if (sent) {
      setSent(null)
      setDraft(blank)
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = meetingSchema.safeParse({ ...draft, mode, slug: page.path.slice(1) })
    if (!parsed.success)
      setErrors(Object.fromEntries(parsed.error.issues.toReversed().map(({ path, message }) => [path[0], message])))
    else if (await meeting.actions.send(parsed.data)) setSent(parsed.data)
  }

  return (
    <BottomSheet open={mode !== null} onOpenChange={(open) => !open && close()}>
      <BottomSheetContent className={styles.sheet}>
        {sent ? (
          <div className={styles.done} role="status">
            <BottomSheetTitle className={styles.title}>
              {sampleSite ? '입력 내용 확인' : '일정 문의를 보냈습니다'}
            </BottomSheetTitle>
            <BottomSheetDescription className={styles.quiet}>
              {sampleSite
                ? '입력한 내용은 전송하지 않았습니다. 예약도 없습니다.'
                : `${sent.contact}로 연락드려 일정을 조율합니다.`}
            </BottomSheetDescription>
            <dl>
              <div>
                <dt>{sheet.modes[sent.mode].name}</dt>
                <dd>{sent.day === null ? '요일 무관' : `${days[sent.day]}요일`}</dd>
              </div>
              <div>
                <dt>{sent.name}</dt>
                <dd>{sent.contact}</dd>
              </div>
            </dl>
            <Button variant="plain" size="none" className={styles.submit} onClick={close}>
              닫기
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className={styles.form}>
            <BottomSheetHeader className={styles.head}>
              <BottomSheetTitle className={styles.title}>
                {mode === null ? '' : sheet.modes[mode].name}
              </BottomSheetTitle>
              <BottomSheetDescription className={styles.quiet}>
                {sampleSite
                  ? '체험 화면입니다. 문의를 보내거나 예약을 잡지 않습니다.'
                  : '원하는 요일을 선택해 주세요. 일정을 확인한 뒤 연락드립니다.'}
              </BottomSheetDescription>
            </BottomSheetHeader>
            <div className={styles.fields}>
              <div role="group" aria-label="희망 요일" className={styles.days}>
                {[...days.keys()]
                  .filter((day) => sheet.days[day])
                  .map((day) => (
                    <Button
                      key={day}
                      variant="plain"
                      size="none"
                      aria-pressed={draft.day === day}
                      onClick={() => change({ day })}
                    >
                      {days[day]}
                    </Button>
                  ))}
                <Button
                  variant="plain"
                  size="none"
                  aria-pressed={draft.day === null}
                  onClick={() => change({ day: null })}
                >
                  요일 무관
                </Button>
              </div>
              <TextField label="이름" required error={errors.name}>
                <Input
                  value={draft.name}
                  maxLength={20}
                  autoComplete="name"
                  onChange={(event) => change({ name: event.target.value })}
                />
              </TextField>
              <TextField label="답변받을 전화번호나 이메일" required error={errors.contact}>
                <Input
                  value={draft.contact}
                  maxLength={60}
                  onChange={(event) => change({ contact: event.target.value })}
                />
              </TextField>
              <TextField label="문의 내용과 희망 시간 (선택)" error={errors.memo}>
                <Textarea
                  value={draft.memo}
                  maxLength={200}
                  rows={2}
                  onChange={(event) => change({ memo: event.target.value })}
                />
              </TextField>
              <div className={styles.consent}>
                <label>
                  <Checkbox
                    checked={draft.agreed}
                    onCheckedChange={(agreed) => change({ agreed: agreed === true })}
                  />
                  {consent.label}
                </label>
                {errors.agreed ? <p role="alert" className={styles.error}>{errors.agreed}</p> : null}
                <p>
                  {consent.items}을 {consent.purpose} 사용하며 {sheet.keepDays}일 후 삭제합니다.{' '}
                  <Link href="/privacy">자세히</Link>
                </p>
              </div>
            </div>
            <Button type="submit" variant="plain" size="none" className={styles.submit} disabled={meeting.isSending}>
              {sampleSite ? '입력 내용 확인하기' : meeting.isSending ? '보내는 중…' : '일정 문의 보내기'}
            </Button>
          </form>
        )}
      </BottomSheetContent>
    </BottomSheet>
  )
}
