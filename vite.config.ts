// Configurazione di Vite. Il sito è pubblicato su GitHub Pages in /grimorio-di-cora/.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { contentValidation } from './vite/content-validation'

export default defineConfig({
  base: '/grimorio-di-cora/',
  plugins: [contentValidation(), react()],
  server: { host: true },
  preview: { host: true },
})
