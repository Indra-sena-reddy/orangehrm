
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  //workers:1,
  fullyParallel:'true',
  testDir: './tests', // Relative path for test scripts
  outputDir: './test-results', // Store results here
  timeout: 120 * 1000, // Global timeout (120s) instead of sleep
  //retries: 1, // Retry failed tests once
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  // Multi-browser execution
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
     {
          name: 'Firefox',
        use: { ...devices['Desktop Firefox'] },
     },
  ],

  // Reporter setup with Allure
  reporter: [
    ['list'], // Console output
    ['allure-playwright', {
      outputFolder: 'allure-results', // Allure results folder
      detail: true,
      suiteTitle: false,
    }],
  ],
});