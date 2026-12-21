import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4386',
    channel: process.env.CHROME_CHANNEL || 'chrome',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  webServer: { command: 'node scripts/serve.mjs', url: 'http://127.0.0.1:4386', reuseExistingServer: false },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { viewport: { width: 390, height: 844 } } },
  ],
})
