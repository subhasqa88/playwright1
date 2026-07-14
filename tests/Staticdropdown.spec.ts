import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
 
  await page.getByLabel('Country:').selectOption('canada');
  await page.getByLabel('Country:').selectOption('uk');
  await page.waitForTimeout(3000)
  await page.getByLabel('Colors:').selectOption(['green','yellow','white']);
  await page.waitForTimeout(3000)
  let count1= await page.locator("select#colors>option").allInnerTexts();
  /* let cleanValues = count1.map(function(value) {
  return value.trim();
}); */
  /* for(let value of count1){
    console.log(value)

  } */

  


  console.log(count1.includes("Red"))
 /*  let set1=new Set(cleanValues)
  console.log(set1.size)
  console.log(cleanValues.length)

  if(set1.size===cleanValues.length){
    console.log("no duplicates")
  }
  else{
    console.log(" duplicates exists")
  }
  let original1=[...cleanValues]
  let sorted1=[...cleanValues].sort()

  
if (JSON.stringify(original1) === JSON.stringify(sorted1)) {
  console.log("Sorted properly ✅");
} else {
  console.log("Not sorted ❌");
} */


});

