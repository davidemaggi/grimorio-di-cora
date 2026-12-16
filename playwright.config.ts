// Test end-to-end: npm run e2e (prima fa la build, poi usa vite preview).
import { defineConfig, devices } from '@playwright/test'

const PORT = 4179

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}/grimorio-di-cora/`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  // Tutti i profili usano Chromium (l'unico motore installato), con le misure dei dispositivi veri.
  projects: [
    { name: 'pixel-7', use: { ...devices['Pixel 7'] } },
    { name: 'iphone-se', use: { ...devices['iPhone SE'], defaultBrowserType: 'chromium' } },
    { name: 'ipad-mini', use: { ...devices['iPad Mini'], defaultBrowserType: 'chromium' } },
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/grimorio-di-cora/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
