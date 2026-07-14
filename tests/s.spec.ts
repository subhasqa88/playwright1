import {test,Locator,expect} from '@playwright/test'
test('Orange link Test',async({page})=>
{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page.locator('input[name=username]').fill('Admin');
await page.locator('input[name=password]').fill('admin123');
await page.locator('button.oxd-button').click(); 
console.log('Login successful');
//const link:Locator = page.getByText('Leave');

//await link.click();

//const king:Locator = page.locator("//span[text()='Leave']");
const king:Locator=page.getByRole('link', { name: 'Leave' });
//const king:Locator=page.getByText('Leave');

await page.waitForTimeout(5000);
await king.click();
})
function add(a:number,b:number){
    return a + b;
}

//Login to OrangeHRM application
