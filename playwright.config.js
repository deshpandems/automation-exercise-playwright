import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 10000 },
  retries: 0,
  reporter: 'html',
  use: {
    browserName: 'chromium',
    viewport: null,                                   // use the real window size
    launchOptions: {
      args: ['--start-maximized'],                    // open maximized
      slowMo: Number(process.env.SLOWMO || 0),
    },
    actionTimeout: 15000,
    navigationTimeout: 30000,
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium' }],
});