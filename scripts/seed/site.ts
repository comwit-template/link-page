import 'server-only'
import { randomBytes } from 'node:crypto'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository } from '../../src/server/repository'

const { content } = sampleData

const isPhoto = (value: object): value is ImageAsset => 'url' in value && 'width' in value

/** 내용 안의 사진을 모두 찾아 바꾼다. 카드를 더해도 이 파일은 고치지 않는다. */
function replacePhotos<T>(value: T, change: (photo: ImageAsset) => ImageAsset): T {
  if (Array.isArray(value)) return value.map((item) => replacePhotos(item, change)) as T
  if (typeof value !== 'object' || value === null) return value
  if (isPhoto(value)) return change(value) as T
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, replacePhotos(item, change)]),
  ) as T
}

/** 견본이 쓰는 사진. 키는 `/site/eden.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const files: Record<string, string> = {}
  replacePhotos(content, (photo) => {
    files[photo.url] = `public${photo.url}`
    return photo
  })
  return files
}

/**
 * 첫 화면에 나오지 않는 앞면은 주소가 곧 열쇠다. 견본의 주소는 공개된 저장소에 있으므로
 * 옮길 때 짐작하기 어려운 새 주소를 준다.
 */
const freshAddresses = (from: SiteContent): SiteContent => ({
  ...from,
  faces: from.faces.map((face) =>
    face.listed ? face : { ...face, slug: `${face.key}-${randomBytes(4).toString('hex')}` },
  ),
})

/** 명함 내용을 DB로 옮긴다. 이미 옮긴 내용이 있으면 관리자가 고쳤을 수 있으므로 그대로 둔다. */
export async function seedSite(photos: Record<string, ImageAsset>) {
  if ((await siteRepository.find()) !== null) return { siteKept: true }
  await siteRepository.save(
    replacePhotos<SiteContent>(freshAddresses(content), (photo) => photos[photo.url]),
  )
  return { siteKept: false }
}
