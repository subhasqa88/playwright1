import{test,expect} from "@playwright/test"

test("firstverification",async({page})=>{
     await page.goto("https://yopmail.com/")
     let title= await page.title()
    console.log(title)
    await expect(page).toHaveTitle(/YOPmail/)

})