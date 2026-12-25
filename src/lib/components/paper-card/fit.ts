import type { TypeKind } from '@/lib/site'

/**
 * 눌러 찍는 글자가 카드 폭을 넘지 않게 폭을 미리 잰다. 서버에서도 같은 값이 나와야 첫 화면부터
 * 제 크기로 그린다. 숫자는 글꼴을 100px 로 놓고 잰 ASCII 32–126 의 폭이다.
 */
const widths = {
  clarendon:
    '30 35 45 66 68 108 89 24 47 47 64 53 29 46 27 52 62 55 62 56 58 57 59 55 57 59 24 25 56 56 56 56 109 89 79 83 86 79 76 90 93 47 64 91 75 110 91 86 73 86 84 70 79 88 89 122 89 82 77 36 52 36 55 56 40 61 68 57 68 58 42 63 69 37 33 68 36 99 71 60 68 66 55 53 40 70 62 89 64 65 56 31 30 30 69',
  gothic:
    '22 32 38 63 64 99 66 20 41 41 56 66 30 45 29 38 68 48 62 65 67 64 65 58 66 65 29 29 66 66 66 56 87 74 64 73 71 60 56 74 72 27 56 68 55 89 71 76 63 76 64 64 65 70 74 103 71 72 66 41 38 41 48 47 48 56 62 58 62 58 38 62 61 27 27 57 27 89 61 60 62 62 40 55 38 61 57 83 56 57 56 41 37 41 66',
}
const table = {
  clarendon: widths.clarendon.split(' ').map(Number),
  gothic: widths.gothic.split(' ').map(Number),
}
/** 글자 사이를 좁힌 만큼(paper-card.module.css 의 --press-track). */
const track: Record<TypeKind, number> = { clarendon: 4.5, gothic: 5, typewriter: 6 }
const hangul: Record<TypeKind, number> = { clarendon: 95, gothic: 87, typewriter: 95 }

/** 글자 크기를 1로 했을 때의 폭(em). */
export function emWidth(text: string, type: TypeKind) {
  let sum = 0
  for (const char of text) {
    const code = char.charCodeAt(0) - 32
    if (code < 0 || code > 94) sum += hangul[type]
    else sum += type === 'typewriter' ? 60 : table[type][code]
    sum -= track[type]
  }
  return Math.max(sum / 100, 0.5)
}
