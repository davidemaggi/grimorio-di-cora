// Configurazione di Vite. Il sito è pubblicato su GitHub Pages in /grimorio-di-cora/.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { contentValidation } from './vite/content-validation'

const DESK = '#1c0b0e'

export default defineConfig({
  base: '/grimorio-di-cora/',
  plugins: [
    contentValidation(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Il Grimorio di Cora',
        short_name: 'Grimorio di Cora',
        description: 'Il libro di magia del Primo Anno.',
        lang: 'it',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: DESK,
        background_color: DESK,
        // Generate da assets/icon-master.png con `npm run icons` (gira da solo prima di dev e build).
        icons: [
          { src: 'icons/pwa-64x64.png?v=2', sizes: '64x64', type: 'image/png' },
          { src: 'icons/pwa-192x192.png?v=2', sizes: '192x192', type: 'image/png' },
          { src: 'icons/pwa-512x512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: 'icons/maskable-icon-512x512.png?v=2',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // I contenuti JSON sono dentro il bundle: precache di codice, font e icone.
        globPatterns: ['**/*.{js,css,html,woff2,svg,png,ico}'],
        // Le illustrazioni sono tante: si mettono in cache solo quando si guardano.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/images/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'grimorio-immagini',
              expiration: { maxEntries: 400 },
              // Le immagini mancanti (404) non finiscono in cache: appena arrivano si vedono.
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Le librerie cambiano di rado: un pezzo a parte resta in cache tra un aggiornamento e l'altro.
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (/[\\/]zod[\\/]/.test(id)) return 'zod'
          return 'react'
        },
      },
    },
  },
  server: { host: true },
  preview: { host: true },
})
