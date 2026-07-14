import { test, expect } from '@playwright/test';

/* test('builtinlocatorverification2', async ({ page }) => {
  await page.goto('file:///C:/Users/subhas.das/Downloads/app.html#');
  await page.getByRole('textbox', { name: 'Username:' }).fill("subhas");
  await page.waitForTimeout(3000);
  await page.getByRole('checkbox', { name: 'Accept terms' }).check();
  
}); */



test('builtinlocatorverification3', async ({ page }) => {
  await page.goto('file:///C:/Users/subhas.das/Downloads/app.html#');
  await page.getByText('This paragraph contains some').click();
  await page.getByText('List item 1').click();
  await expect(page.getByRole('button', { name: 'Submit Form' })).toBeVisible();
  await page.getByText('Click the button above to').click();
  await expect( page.getByPlaceholder('Search products...' )).toBeVisible();

});