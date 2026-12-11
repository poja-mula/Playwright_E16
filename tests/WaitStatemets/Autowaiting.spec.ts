import {test} from '@playwright/test'
test.use({actionTimeout:6000})
// test("check default",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.locator("small-searchterms").fill("computers")
// })
test("Autowait",async({page})=>{
    //fot particular test block
   page.setDefaultTimeout(5000)
    await page.goto("https://demowebshop.tricentis.com/")
   await page.locator("small-searchterms").fill("computers")

   //for method
  await page.locator("[value]").click({timeout:3000})

})

test("test1",async({page})=>{
    await page.goto("://www.saucedemo.com/")
    await page.locator("#user-name").fill("stranger")
})