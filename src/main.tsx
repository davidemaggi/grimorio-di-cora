import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { assetUrl } from './lib/assets'
import { imagePaths } from './content/paths'
import './styles/global.css'

// La texture della pergamena arriva da Codex: se il file manca restano i gradienti CSS.
document.documentElement.style.setProperty(
  '--parchment-image',
  `url(${assetUrl(imagePaths.ui.parchment)})`,
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
