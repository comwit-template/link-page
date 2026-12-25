// 원본 사진을 명함에 쓰는 크기로 만든다: 4:5(1200×1500)로 자른 본 사진과 작은 사진(폭 576, `-s`).
//   node scripts/photos.mjs <사진 폴더>
// 결과는 public/site/{파일 이름}.webp. 자를 때는 눈길이 가는 곳을 남긴다. 이름을 content.ts 에 적는다.
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <사진 폴더>')
mkdirSync('public/site', { recursive: true })
for (const file of readdirSync(source).filter((name) => /\.(png|jpe?g|webp|heic)$/i.test(name))) {
  const out = `public/site/${parse(file).name}`
  const { data, info } = await sharp(join(source, file))
    .rotate()
    .resize(1200, 1500, { fit: 'cover', position: 'attention' })
    .webp({ quality: 80 })
    .toBuffer({ resolveWithObject: true })
  await sharp(data).toFile(`${out}.webp`)
  await sharp(data).resize(576).webp({ quality: 76 }).toFile(`${out}-s.webp`)
  console.log(parse(file).name, info.width, info.height)
}
