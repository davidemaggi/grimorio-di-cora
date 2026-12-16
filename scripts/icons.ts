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

// Il master ha già lo sfondo bordeaux a tutta pagina e il libro al centro con margine sicuro:
// niente cornice aggiunta (il preset di serie la farebbe bianca su maskable e Apple).
const bordeaux = { r: 0x58, g: 0x01, b: 0x0d, alpha: 1 }
const preset = {
  transparent: {
    sizes: [64, 192, 512],
    favicons: [[48, 'favicon.ico']] as [number, string][],
    padding: 0,
  },
  maskable: { sizes: [512], padding: 0, resizeOptions: { background: bordeaux } },
  apple: { sizes: [180], padding: 0, resizeOptions: { background: bordeaux } },
}

mkdirSync(outDir, { recursive: true })
const plan = await instructions({
  imageResolver: () => readFileSync(master),
  imageName: 'icon-master.png',
  preset,
  basePath: '/',
  htmlLinks: { xhtml: false, includeId: false },
  resolveSvgName: (name) => name,
})
await generateAssets(plan, true, outDir)
console.log('Icone della PWA aggiornate in public/icons/.')
