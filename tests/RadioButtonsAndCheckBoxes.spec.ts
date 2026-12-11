import {test,expect} from '@playwright/test'
test("radionButtons",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
   // await page.locator("[value='Upi']").click()
    await page.locator("[value='wallet']").check()
    await page.waitForTimeout(3000)
    //isChecked()
    console.log(await page.locator("[value='wallet']").isChecked());
    //asserting
    expect( page.locator("[value='wallet']")).toBeChecked()
})

test("checkboxes",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator("#domain_a").check()
     await page.waitForTimeout(3000)
      await page.locator("#domain_a").uncheck()
         await page.waitForTimeout(3000);

})