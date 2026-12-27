import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,                       // run tests in parallel
  forbidOnly: !!process.env.CI,              // a stray test.only fails CI
  retries: process.env.CI ? 2 : 0,           // retry only in CI
  workers: process.env.CI ? 1 : undefined,   // 1 worker in CI (the shared app/DB is a single instance)
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4200',  // local Docker app by default
    testIdAttribute: 'data-test',            // getByTestId reads data-test="..."
    trace: 'on-first-retry',                 // full trace when a test needed a retry
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});