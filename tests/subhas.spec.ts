import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('subhas');
  await expect(page.locator('#post-body-1307673142697428135')).toContainText('Phone:');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await expect(page.locator('#HTML1')).toContainText('Amit');
  await page.getByRole('cell', { name: '$7.99' }).click();
});