'use client'

import { Checkbox } from '@/lib/components/ui/checkbox'
import { Switch } from '@/lib/components/ui/switch'
import { siteCopy, type Photo, type SiteContent } from '@/lib/site'
import { AdminSection, PhotoField, TextInput } from '@/services/admin/_components'
import { Rows } from './rows'

type Group = Exclude<keyof SiteContent, 'faces' | 'mark'>
const { contacts: names, cards, days } = siteCopy
/** 새 작업은 사진을 넣기 전까지 저장되지 않는다. */
const noPhoto: Photo = { url: '', width: 1, height: 1 }
const digits = (value: string) => Number(value.replaceAll(/\D/g, '').slice(0, 9))

export function SiteForm({
  draft,
  onChange,
}: {
  draft: SiteContent
  onChange(change: (current: SiteContent) => SiteContent): void
}) {
  const { contacts, works, shop, film, meet, share } = draft
  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends Group>(key: K, part: Partial<SiteContent[K]>) {
    onChange((current) => ({ ...current, [key]: { ...current[key], ...part } }))
  }
  const adSwitch = (ad: boolean, set: (ad: boolean) => void) => (
    <label className="flex min-h-11 items-center gap-2 text-body-sm font-semibold">
      <Switch checked={ad} onCheckedChange={set} />
      협찬·제휴 링크
    </label>
  )

  return (
    <>
      <AdminSection title="연락처" description="여기에 적어도 바로 보이지 않아요. 앞면마다 켠 것만 나와요.">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label={names.phone} type="tel" value={contacts.phone} max={20} onChange={(phone) => patch('contacts', { phone })} />
          <TextInput label={names.email} type="email" value={contacts.email} max={80} onChange={(email) => patch('contacts', { email })} />
          <TextInput label="카카오톡 채널이나 오픈채팅 주소" type="url" value={contacts.messenger} max={500} onChange={(messenger) => patch('contacts', { messenger })} />
          <TextInput label="인스타그램 주소" type="url" value={contacts.instagram} max={500} onChange={(instagram) => patch('contacts', { instagram })} />
          <TextInput label="홈페이지 주소" type="url" value={contacts.website} max={500} onChange={(website) => patch('contacts', { website })} />
          <TextInput label={names.hours} value={contacts.hours} max={60} onChange={(hours) => patch('contacts', { hours })} />
          <TextInput label={names.address} value={contacts.address} max={100} className="sm:col-span-2" onChange={(address) => patch('contacts', { address })} />
        </div>
      </AdminSection>

      <AdminSection title={cards.works}>
        <Rows
          name="작업"
          max={16}
          items={works.items}
          blank={{ title: '', detail: '', photo: noPhoto, url: '' }}
          onChange={(items) => patch('works', { items })}
        >
          {(item, set) => (
            <div className="grid grid-cols-[104px_1fr] gap-4">
              <PhotoField label={`${item.title || '새 작업'} 사진(세로 4:5)`} image={item.photo.url ? item.photo : null} shape="tall" onChange={(photo) => set({ photo })} />
              <div className="space-y-3">
                <TextInput label="이름" value={item.title} max={30} required onChange={(title) => set({ title })} />
                <TextInput label="설명" value={item.detail} max={40} onChange={(detail) => set({ detail })} />
                <TextInput label="더 보기 주소" type="url" value={item.url} max={500} onChange={(url) => set({ url })} />
              </div>
            </div>
          )}
        </Rows>
      </AdminSection>

      <AdminSection title={cards.shop}>
        <TextInput label="가게 전체 주소" type="url" value={shop.url} max={500} onChange={(url) => patch('shop', { url })} />
        <Rows
          name="물건"
          max={6}
          items={shop.items}
          blank={{ name: '', price: 0, url: '', ad: false }}
          onChange={(items) => patch('shop', { items })}
        >
          {(item, set) => (
            <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
              <TextInput label="이름" value={item.name} max={24} required onChange={(name) => set({ name })} />
              <TextInput label="값(원)" inputMode="numeric" value={item.price ? String(item.price) : ''} onChange={(price) => set({ price: digits(price) })} />
              <TextInput label="사는 곳 주소" type="url" value={item.url} max={500} onChange={(url) => set({ url })} />
              <div className="flex items-end">{adSwitch(item.ad, (ad) => set({ ad }))}</div>
            </div>
          )}
        </Rows>
      </AdminSection>

      <AdminSection title={cards.film}>
        <div className="grid gap-4 sm:grid-cols-[150px_1fr]">
          <PhotoField label="사진(세로 4:5)" image={film.photo} shape="tall" onChange={(photo) => patch('film', { photo })} onClear={() => patch('film', { photo: null })} />
          <TextInput label="한 줄 소개" value={film.note} max={60} onChange={(note) => patch('film', { note })} />
        </div>
        <Rows
          name="영상"
          max={4}
          items={film.items}
          blank={{ title: '', length: '', url: '', ad: false }}
          onChange={(items) => patch('film', { items })}
        >
          {(item, set) => (
            <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
              <TextInput label="제목" value={item.title} max={30} required onChange={(title) => set({ title })} />
              <TextInput label="길이" value={item.length} max={12} onChange={(length) => set({ length })} />
              <TextInput label="주소" type="url" value={item.url} max={500} onChange={(url) => set({ url })} />
              <div className="flex items-end">{adSwitch(item.ad, (ad) => set({ ad }))}</div>
            </div>
          )}
        </Rows>
      </AdminSection>

      <AdminSection title={cards.meet}>
        <TextInput label="한 줄 안내" value={meet.note} max={60} onChange={(note) => patch('meet', { note })} />
        <div role="group" aria-label="만날 수 있는 요일" className="flex flex-wrap gap-x-5">
          {days.map((day, index) => (
            <label key={day} className="flex min-h-11 items-center gap-2 text-body">
              <Checkbox
                checked={meet.days[index]}
                onCheckedChange={(on) => patch('meet', { days: meet.days.map((old, i) => (i === index ? on === true : old)) })}
              />
              {day}
            </label>
          ))}
        </div>
        <Rows
          name="방법"
          min={1}
          max={4}
          items={meet.modes}
          blank={{ name: '', detail: '' }}
          onChange={(modes) => patch('meet', { modes })}
        >
          {(item, set) => (
            <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
              <TextInput label="만나는 방법" value={item.name} max={20} required onChange={(name) => set({ name })} />
              <TextInput label="걸리는 시간" value={item.detail} max={20} onChange={(detail) => set({ detail })} />
            </div>
          )}
        </Rows>
        <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
          <TextInput label="쓰고 있는 예약 주소" type="url" value={meet.url} max={500} hint="적으면 쪽지를 받지 않고 이 주소로 보내요." onChange={(url) => patch('meet', { url })} />
          <TextInput label="쪽지를 지우는 날수" inputMode="numeric" value={String(meet.keepDays)} hint="7일부터 365일까지" onChange={(keepDays) => patch('meet', { keepDays: digits(keepDays) })} />
        </div>
      </AdminSection>

      <AdminSection title="메신저에 보낼 때">
        <PhotoField label="공유 사진(가로 1200×630)" image={share.image} shape="share" className="max-w-80" onChange={(image) => patch('share', { image })} />
        <TextInput label="귀퉁이에 작게 찍는 이름" value={draft.mark} max={24} hint="비우면 나오지 않아요." onChange={(mark) => onChange((current) => ({ ...current, mark }))} />
      </AdminSection>
    </>
  )
}
