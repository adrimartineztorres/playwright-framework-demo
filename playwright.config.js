const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'on-first-retry', screenshot: 'only-on-failure' },
  projects: [
    { name: 'ui', testDir: './tests/ui', use: { baseURL: 'https://www.saucedemo.com' } },
    { name: 'api', testDir: './tests/api', use: { baseURL: 'https://jsonplaceholder.typicode.com' } },
  ],
});
