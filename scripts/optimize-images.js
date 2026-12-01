import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const INPUT_DIR = path.resolve('raw-images')
const OUTPUT_DIR = path.resolve('src/assets/images')

const IMAGES = [
  { name: 'hero', widths: [400, 800, 1600] },
  { name: 'banner-texture', widths: [400, 800, 1600] },
  { name: 'product-phone-1', widths: [400, 800] },
  { name: 'product-ear-2', widths: [400, 800] },
  { name: 'product-ear-stick', widths: [400, 800] },
  { name: 'category-all-1', widths: [400, 800, 1600] },
  { name: 'category-all-2', widths: [400, 800] },
  { name: 'category-audio-1', widths: [400, 800] },
  { name: 'category-audio-2', widths: [400, 800, 1600] },
  { name: 'category-acc-1', widths: [400, 800, 1600] },
  { name: 'category-acc-2', widths: [400, 800] },
]

fs.mkdirSync(OUTPUT_DIR, { recursive: true })

for (const img of IMAGES) {
  const inputPath = path.join(INPUT_DIR, `${img.name}.png`)

  if (!fs.existsSync(inputPath)) {
    console.warn(`⚠️ Файл не знайдено: ${inputPath}`)
    continue
  }

  const maxW = Math.max(...img.widths)

  for (const width of img.widths) {
    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 65 })
      .toFile(path.join(OUTPUT_DIR, `${img.name}-${width}.avif`))

    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(OUTPUT_DIR, `${img.name}-${width}.webp`))
  }

  await sharp(inputPath)
    .resize({ width: maxW, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUTPUT_DIR, `${img.name}-${maxW}.jpg`))

  console.log(`✓ ${img.name} -> ${img.widths.join('w, ')}w (avif, webp, jpg)`)
}

console.log('\nГотово! Усі зображення Nothing збережено у src/assets/images/')
