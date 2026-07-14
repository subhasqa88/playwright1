import{test,expect,Locator} from "@playwright/test"
test("loactorverification",async({page})=>{
    await page.goto("file:///C:/Users/subhas.das/Downloads/app.html")
    console.log("page loaded")
    await page.getByRole("textbox",{name:"username"}).fill("Subhas")
    await page.waitForTimeout(3000);
    //await page.getByRole("checkbox",{name:"Accept terms"}).click();
     await page.waitForTimeout(3000);
     expect(page.getByText("Div with button role")).toBeVisible();
     await page.waitForTimeout(3000);
     let button:Locator=page.getByText("Buttons")
     console.log(await button.textContent())
     let label:Locator=page.getByLabel("Username:")
     console.log(await label.inputValue())
      let label1:Locator=page.getByText("username:")
console.log(await label1.textContent())
await page.getByLabel("Email Address:").fill("subhas.das@tavnt.com")
 await page.waitForTimeout(9000);
 await page.locator("input[type='number']").fill("78")
 await page.waitForTimeout(3000);

})