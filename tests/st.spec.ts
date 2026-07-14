
import { test, expect } from '@playwright/test';

test('Verify Phone textbox', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const phone = page.locator('#phone');

  await expect(phone).toBeVisible();
  await phone.fill('1234567890');

  await page.waitForTimeout(4000);
});




 test.only ('Check Sunday checkbox', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const sun = page.getByLabel('Sunday');

  await expect(sun).toBeVisible();
  await sun.check();

  await page.waitForTimeout(4000);
});

