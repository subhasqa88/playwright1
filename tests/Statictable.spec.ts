import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const table=page.locator("table[name='BookTable']");
  let row= table.locator("tr")
  let rowcount= await row.count()
  let totalprice:number=0
  for(let i=1;i<rowcount;i++){
     let cellvalue=await row.nth(i).locator("td").allInnerTexts();
      
     
/* if (cellvalue[1] === "Mukesh") {
            console.log(cellvalue);
        } */
       
       
      totalprice= totalprice+parseInt(cellvalue[3])

    
     }
     console.log(totalprice); 
 

 /*  let row1=await row.all()
  //console.log(row.count())
  for (let value of row1){

let cell= await row.locator("td").allInnerTexts()

console.log(cell)

  }
  */
  
}); 