import type { CardPage } from '@/lib/site'

/** 아이폰과 안드로이드의 연락처 앱이 함께 읽는 vCard 3.0. 이 앞면에 켜 둔 연락처만 담는다. */

const escape = (value: string) =>
  value.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;')

/** 한 줄은 75바이트까지다. 한글이 가운데서 끊기지 않게 글자 단위로 접는다. */
function fold(line: string) {
  const encoder = new TextEncoder()
  const rows = ['']
  let size = 0
  for (const char of line) {
    const bytes = encoder.encode(char).length
    if (size + bytes > 73) {
      rows.push(' ')
      size = 1
    }
    rows[rows.length - 1] += char
    size += bytes
  }
  return rows.join('\r\n')
}

export function vcard(card: CardPage, origin: string) {
  // 아이폰은 주소마다 붙인 이름(X-ABLabel)을 보여 준다. 다른 연락처 앱은 주소만 읽는다.
  const links = [
    ...card.contacts.filter(({ href }) => href?.startsWith('https://')).filter(({ kind }) => kind !== 'address'),
    { label: '명함', href: `${origin}${card.path}` },
  ].flatMap(({ label, href }, index) => [`item${index + 1}.URL:${href}`, `item${index + 1}.X-ABLabel:${escape(label)}`])
  const rows = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    // 이름을 성과 이름으로 나누지 않는다. 적은 그대로 저장된다.
    `N:;${escape(card.saveAs)};;;`,
    `FN:${escape(card.saveAs)}`,
    ...(card.job ? [`TITLE:${escape(card.job)}`] : []),
    ...card.contacts.flatMap(({ kind, label, value }) => {
      switch (kind) {
        case 'phone':
          return `TEL;TYPE=CELL:${value}`
        case 'email':
          return `EMAIL;TYPE=INTERNET:${escape(value)}`
        case 'address':
          return `ADR;TYPE=WORK:;;${escape(value)};;;;`
        case 'hours':
          return `NOTE:${escape(`${label}: ${value}`)}`
        default:
          return []
      }
    }),
    ...links,
    'END:VCARD',
  ]
  return rows.map(fold).join('\r\n') + '\r\n'
}

export const vcardName = (card: CardPage) => `${card.saveAs.replaceAll(/[\\/:*?"<>|]/g, ' ')}.vcf`
