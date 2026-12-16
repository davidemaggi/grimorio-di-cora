// Genera le icone della PWA (favicon, apple-touch, 64/192/512, maskable) in public/icons/
// a partire da assets/icon-master.png. Gira da solo prima di `dev` e di `build`.
// Se il master manca, prima crea il segnaposto.
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { instructions } from '@vite-pwa/assets-generator/api/instructions'
import { generateAssets } from '@vite-pwa/assets-generator/api/generate-assets'
import { imagePaths } from '../src/content/paths'

const root = resolve(import.meta.dirname, '..')
const master = resolve(root, imagePaths.iconMaster)
const outDir = resolve(root, 'public/icons')

if (!existsSync(master)) {
  execFileSync('npx', ['tsx', resolve(root, 'scripts/placeholder-icon.ts')], { stdio: 'inherit' })
}

mkdirSync(outDir, { recursive: true })
const plan = await instructions({
  imageResolver: () => readFileSync(master),
  imageName: 'icon-master.png',
  preset: 'minimal-2023',
  basePath: '/',
  htmlLinks: { xhtml: false, includeId: false },
  resolveSvgName: (name) => name,
})
await generateAssets(plan, true, outDir)
console.log('Icone della PWA aggiornate in public/icons/.')
