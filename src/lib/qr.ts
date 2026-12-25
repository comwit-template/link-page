import { encode } from 'uqr'

/** QR 을 이 기기에서 그린다. 주소를 다른 서비스에 보내지 않는다. */
export function qrPath(text: string) {
  // 카메라가 조금 비스듬하거나 화면에 지문이 묻어도 읽히게 M(15%)으로 한다.
  const { data, size } = encode(text, { ecc: 'M', border: 0 })
  let path = ''
  for (const [y, row] of data.entries())
    for (let x = 0; x < size; x++) {
      if (!row[x]) continue
      const from = x
      while (row[x + 1]) x++
      path += `M${from} ${y}h${x - from + 1}v1H${from}z`
    }
  return { path, size }
}
