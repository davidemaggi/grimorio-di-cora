// Genera le icone della PWA (favicon, apple-touch, 64/192/512, maskable) in public/icons/
// a partire da assets/icon-master.png. Gira da solo prima di `dev` e di `build`.
// Se il master manca, prima crea il segnaposto.
import { existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import { instructions } from '@vite-pwa/assets-generator/api/instructions'
import { generateAssets } from '@vite-pwa/assets-generator/api/generate-assets'
import { imagePaths } from '../src/content/paths'

const root = resolve(import.meta.dirname, '..')
const master = resolve(root, imagePaths.iconMaster)
const outDir = resolve(root, 'public/icons')

if (!existsSync(master)) {
  execFileSync('npx', ['tsx', resolve(root, 'scripts/placeholder-icon.ts')], { stdio: 'inherit' })
}

// Il master ha il libro al centro con tanto sfondo attorno: sul telefono sembrerebbe un libretto
// in una cornice enorme. Lo ritagliamo attorno al libro: per le icone normali il libro riempie
// circa l'82% del lato, per la maskable resta un po' di margine perché Android la taglia a cerchio.
const bordeaux = { r: 0x58, g: 0x01, b: 0x0d, alpha: 1 }

async function bookBox(file: string) {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
  const [br, bg, bb] = [data[0]!, data[1]!, data[2]!]
  let x0 = info.width,
    y0 = info.height,
    x1 = 0,
    y1 = 0
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * info.channels
      const d = Math.abs(data[i]! - br) + Math.abs(data[i + 1]! - bg) + Math.abs(data[i + 2]! - bb)
      if (d > 90) {
        x0 = Math.min(x0, x)
        x1 = Math.max(x1, x)
        y0 = Math.min(y0, y)
        y1 = Math.max(y1, y)
      }
    }
  return { x0, y0, x1, y1, size: info.width }
}

async function cropAround(file: string, fill: number) {
  const box = await bookBox(file)
  const side = Math.min(box.size, Math.round(Math.max(box.x1 - box.x0, box.y1 - box.y0) / fill))
  const cx = (box.x0 + box.x1) / 2,
    cy = (box.y0 + box.y1) / 2
  const left = Math.round(Math.min(Math.max(cx - side / 2, 0), box.size - side))
  const top = Math.round(Math.min(Math.max(cy - side / 2, 0), box.size - side))
  return sharp(file).extract({ left, top, width: side, height: side }).resize(1024, 1024)
}

const tight = await (await cropAround(master, 0.82)).png().toBuffer()
const preset = {
  transparent: {
    sizes: [64, 192, 512],
    favicons: [[48, 'favicon.ico']] as [number, string][],
    padding: 0,
  },
  // Il generatore la vuole: la riscriviamo subito dopo con il ritaglio più largo.
  maskable: { sizes: [512], padding: 0, resizeOptions: { background: bordeaux } },
  apple: { sizes: [180], padding: 0, resizeOptions: { background: bordeaux } },
}

mkdirSync(outDir, { recursive: true })
const plan = await instructions({
  imageResolver: () => tight,
  imageName: 'icon-master.png',
  preset,
  basePath: '/',
  htmlLinks: { xhtml: false, includeId: false },
  resolveSvgName: (name) => name,
})
await generateAssets(plan, true, outDir)
// Maskable a parte: zona sicura di Android, il libro riempie circa due terzi del lato.
await (
  await cropAround(master, 0.66)
)
  .resize(512, 512)
  .png()
  .toFile(resolve(outDir, 'maskable-icon-512x512.png'))
console.log('Icone della PWA aggiornate in public/icons/.')
