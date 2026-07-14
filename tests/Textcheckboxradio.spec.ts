import { test, expect } from '@playwright/test';

test('text box visibility', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  
   //expect( page.locator('#name')).toBeVisible();
   let textboxname=page.locator('#name')
   expect( textboxname).toBeEnabled();
    await textboxname.fill("subhas")
     await page.waitForTimeout(3000)
     console.log(await textboxname.inputValue())
   
     await page.getByRole('radio', { name: 'Male', exact: true }).check();
     await page.waitForTimeout(3000)
     
     await page.getByRole('radio', { name: 'Female', exact: true }).check();
    
     await page.getByRole('checkbox', { name: 'Sunday' }).check();
      await page.waitForTimeout(3000)
      let allcheckbox=page.locator("input.form-check-input[type=checkbox]");
       await page.waitForTimeout(3000)

      //let count=await allcheckbox.count()
      /* for(let i=0;i<count;i++){
        await allcheckbox.nth(i).check();
      } */
     allcheckbox.first().check()
     allcheckbox.last().check()
     await page.waitForTimeout(3000)
     
     
});