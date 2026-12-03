import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',
  fullyParallel: true,
  timeout: 30_000,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-api-report',
      open: 'never'
    }]
  ],

  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      Accept: 'application/json'
    }
  },

  outputDir: 'test-results-api'
});
