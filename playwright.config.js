
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Sequential execution
  workers: 1,
  fullyParallel: false,

  // Timeout settings
  timeout: 90000,
  expect: {
    timeout: 15000,
  },

  // Retry failed tests
  retries: 2,

  reporter: 'html',

  use: {
    browserName: 'chromium',

    viewport: null,

    launchOptions: {
      args: ['--start-maximized'],
      slowMo: Number(process.env.SLOWMO || 0),
    },

    actionTimeout: 20000,
    navigationTimeout: 45000,

    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
    },
  ],
});
