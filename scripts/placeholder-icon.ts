// Crea assets/icon-master.png (1024×1024) come segnaposto, solo se non esiste già.
// Uso: npm run icons:placeholder
// Quando Codex consegna l'icona vera basta sovrascrivere il file: questo script non la tocca.
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import sharp from 'sharp'
import { imagePaths } from '../src/content/paths'
import { PLACEHOLDER_SIGNATURE } from './lib/placeholder-icon'

const target = resolve(import.meta.dirname, '..', imagePaths.iconMaster)

if (existsSync(target)) {
  console.log(`${imagePaths.iconMaster} esiste già: non lo tocco.`)
  process.exit(0)
}

// Tela rosso scuro, doppia cornice d'oro e una grande stella a quattro punte.
// Tutto dentro l'80% centrale, così l'icona "maskable" non viene tagliata.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <radialGradient id="cloth" cx="45%" cy="40%" r="75%">
      <stop offset="0" stop-color="#6b1d1d"/>
      <stop offset="1" stop-color="#3a0f10"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3d27a"/>
      <stop offset=".55" stop-color="#c9952c"/>
      <stop offset="1" stop-color="#8a6420"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#cloth)"/>
  <circle cx="512" cy="512" r="380" fill="none" stroke="url(#gold)" stroke-width="22"/>
  <circle cx="512" cy="512" r="340" fill="none" stroke="#c9952c" stroke-width="6" opacity=".7"/>
  <path d="M512 212 C540 420 604 484 812 512 C604 540 540 604 512 812 C484 604 420 540 212 512 C420 484 484 420 512 212 Z" fill="url(#gold)"/>
  <circle cx="512" cy="512" r="46" fill="#4a1414"/>
  <circle cx="512" cy="512" r="22" fill="#f3d27a"/>
</svg>`

mkdirSync(dirname(target), { recursive: true })
await sharp(Buffer.from(svg))
  .withExif({ IFD0: { ImageDescription: PLACEHOLDER_SIGNATURE } })
  .png()
  .toFile(target)
console.log(`Creato ${imagePaths.iconMaster} (segnaposto).`)
