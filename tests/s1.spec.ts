import {test,Locator,expect} from '@playwright/test'
test('Verify Dropdowns', async({page})=>

    {
      await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
     const un:Locator=page.locator("input[name='username']");
     await un.fill('Admin');
     const pw:Locator=page.locator("input[type='password']");
     await pw.fill('admin123');
     const ll:Locator=page.locator('.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button');
     await ll.click();
     await page.waitForURL(/dashboard/);
     await expect(page.getByRole('link', { name: 'Leave' })).toBeVisible();
     await page.getByRole('link', { name:'Leave'}).click();
     await expect(page).toHaveURL(/leave/);
      
     const cl:Locator=page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow']");
                                    
     await cl.nth(0).click();
     //const dr:Locator=page.locator(".oxd-icon.bi-caret-up-fill.oxd-select-text--arrow");
    // await dr.click();

    await page.waitForTimeout(3000);
    })