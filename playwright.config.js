import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 10000 },
  retries: 0,
  reporter: 'html',
  use: {
    ...devices['Desktop Chrome'],
    actionTimeout: 15000,
    navigationTimeout: 30000,
    launchOptions: { slowMo: Number(process.env.SLOWMO || 0) },
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium' }],
});