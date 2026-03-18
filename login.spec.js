const { test, expect } = require('@playwright/test');

test('login test', async ({ page }) => {

  // Open website
  await page.goto('https://example.com/login');

  // Enter username
  await page.fill('#username', 'your_username');

  // Enter password
  await page.fill('#password', 'your_password');

  // Click login button
  await page.click('#loginBtn');

  // Verify login success (example: dashboard visible)
  await expect(page).toHaveURL(/dashboard/);

});