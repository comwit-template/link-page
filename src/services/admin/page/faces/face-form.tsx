'use client'

import { Button } from '@/lib/components/ui/button'
import { Switch } from '@/lib/components/ui/switch'
import { contactKinds, siteCopy, typeKinds, type Face, type SiteContent } from '@/lib/site'
import { AdminSection, LongText, PhotoField, TextInput } from '@/services/admin/_components'
import { CardOrder } from './card-order'
import styles from './faces.module.css'

/** 종이와 잘 맞는 옆면 색. 다른 색은 아래 칸에 직접 적는다. */
const EDGES = [
  ['주홍', '#e2421c'],
  ['먹', '#26221f'],
  ['남색', '#24408e'],
  ['솔잎', '#1f5c49'],
  ['겨자', '#d79a1e'],
  ['팥', '#7c2736'],
] as const

export function FaceForm({
  content,
  face,
  onChange,
}: {
  content: SiteContent
  face: Face
  onChange(part: Partial<Face>): void
}) {
  const { title, note } = face
  return (
    <div className="space-y-6">
      <AdminSection title="눌러 찍는 이름">
        <div className="grid grid-cols-2 gap-3">
          <TextInput label="첫 줄" value={title.first} max={14} required onChange={(first) => onChange({ title: { ...title, first } })} />
          <TextInput label="둘째 줄" value={title.second} max={14} onChange={(second) => onChange({ title: { ...title, second } })} />
        </div>
        <div role="group" aria-label="글씨체" className={styles.types}>
          {typeKinds.map((type) => (
            <Button key={type} variant="plain" size="none" aria-pressed={face.type === type} onClick={() => onChange({ type })}>
              <span data-type={type}>Aa</span>
              {siteCopy.types[type]}
            </Button>
          ))}
        </div>
        <div role="group" aria-label="옆면 색" className={styles.swatches}>
          {EDGES.map(([name, color]) => (
            <Button
              key={color}
              variant="plain"
              size="none"
              aria-label={`옆면 ${name}`}
              aria-pressed={face.edge.toLowerCase() === color}
              style={{ '--color': color } as React.CSSProperties}
              onClick={() => onChange({ edge: color })}
            />
          ))}
        </div>
        <TextInput label="옆면 색 직접 적기" value={face.edge} max={7} onChange={(edge) => onChange({ edge })} />
      </AdminSection>

      <AdminSection title="작은 글씨">
        <TextInput label="이름" value={face.name} max={24} required onChange={(name) => onChange({ name })} />
        <TextInput label="하는 일" value={face.job} max={30} onChange={(job) => onChange({ job })} />
        <TextInput label="받는 사람 연락처에 저장될 이름" value={face.saveAs} max={30} required onChange={(saveAs) => onChange({ saveAs })} />
      </AdminSection>

      <AdminSection title="보이는 연락처" description="켠 것만 이 앞면과 연락처 파일에 들어가요.">
        <ul className="divide-y divide-border border-y border-border">
          {contactKinds.map((kind) => (
            <li key={kind} className="flex min-h-12 items-center gap-3">
              <Switch
                checked={face.shows.includes(kind)}
                disabled={!content.contacts[kind]}
                aria-label={`${siteCopy.contacts[kind]} 보이기`}
                onCheckedChange={(on) =>
                  onChange({ shows: on ? [...face.shows, kind] : face.shows.filter((item) => item !== kind) })
                }
              />
              <span className="text-body">{siteCopy.contacts[kind]}</span>
              <span className="ml-auto max-w-[55%] truncate text-body-sm text-muted-foreground">
                {content.contacts[kind] || '아직 안 적었어요'}
              </span>
            </li>
          ))}
        </ul>
      </AdminSection>

      <AdminSection title="겹치는 카드">
        <CardOrder cards={face.cards} onChange={(cards) => onChange({ cards })} />
      </AdminSection>

      <AdminSection title="인사 카드">
        <TextInput label="제목" value={note.title} max={40} onChange={(text) => onChange({ note: { ...note, title: text } })} />
        <LongText label="글" value={note.body} max={140} rows={4} onChange={(body) => onChange({ note: { ...note, body } })} />
        <PhotoField
          label="사진(세로 4:5)"
          image={note.photo}
          shape="tall"
          className="max-w-[180px]"
          onChange={(photo) => onChange({ note: { ...note, photo } })}
          onClear={() => onChange({ note: { ...note, photo: null } })}
        />
      </AdminSection>

      <AdminSection title="주소와 고르기">
        <TextInput
          label="이 앞면의 주소"
          value={face.slug}
          max={40}
          required
          hint="바꾸면 전에 건넨 QR은 열리지 않아요."
          onChange={(slug) => onChange({ slug: slug.toLowerCase() })}
        />
        <Button
          variant="outline"
          onClick={() => onChange({ slug: `${face.key}-${crypto.randomUUID().slice(0, 6)}` })}
        >
          짐작하기 어려운 주소로 바꾸기
        </Button>
        <label className="flex min-h-11 items-center gap-3 text-body-sm font-semibold">
          <Switch checked={face.listed} onCheckedChange={(listed) => onChange({ listed })} />
          첫 화면에서 고를 수 있게 하기
        </label>
        <p className="text-body-sm text-muted-foreground">
          {face.listed
            ? '검색에도 나와요.'
            : '검색에는 나오지 않아요. 주소를 아는 사람은 누구나 볼 수 있으니 전화번호를 켤 때는 주소를 짐작하기 어렵게 해 주세요.'}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <TextInput label="건넬 때 고르는 이름" value={face.label} max={12} required onChange={(label) => onChange({ label })} />
          <TextInput label="첫 화면의 말" value={face.choice} max={12} required onChange={(choice) => onChange({ choice })} />
        </div>
      </AdminSection>
    </div>
  )
}
