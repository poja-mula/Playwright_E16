import {test,expect} from '@playwright/test'
test("waitforText",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("locked_out_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    await expect(page.getByText("Products")).toBeVisible()
    console.log("product heading is visible");
    
})
test("waitforTimeout",async({page})=>{
    await page.goto("https://www.amazon.in/")
    let tf = page.locator("#twotabsearchtextbox")
    await tf.fill("shoes")
   // await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor()
   await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({timeout:3000})
   let a = await page.locator("[role='gridcell']").allTextContents()
   console.log(a);
})
test("waitforElement state",async({page})=>{
    await page.goto("https://www.amazon.in/")
    let tf =page.locator("input#twotabsearchtextbox")
    await tf.fill("shoes")
   await page.locator("[role='gridcell']",{hasText:" for men sports"}).waitFor({state:'visible'})//waits for default time
 //  await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'attached',timeout:3000})
 // await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'detached',timeout:3000})
   
   let a = await page.locator("[role='gridcell']").allTextContents()
   console.log(a);
})

test("wait for selector",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForSelector("input#twotabsearchtextbox",{state:'visible'})
    await page.locator("input#twotabsearchtextbox").fill("iphone")
    let b = await page.locator("[class='s-suggestion-container']").allTextContents()
    page.waitForTimeout(2000)
    console.log(b);
    
})

test("wait for navigation",async({page})=>{
    await page.goto("https://www.amazon.in/")
   await Promise.all([
    page.waitForNavigation(),
    page.click("#nav-cart-count")
   ])

//waitforURL
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()
await page.waitForURL("https://www.saucedemo.com/inventory.html")
console.log("navigated to invetory page");
})
test("wait for load state",async({page})=>{
    await page.goto("https://www.amazon.in/")
     await page.click("#nav-cart-count")
     //load
     await page.waitForLoadState('load')
     //document loaded
      await page.waitForLoadState('domcontentloaded')
      //networkidle
       await page.waitForLoadState('networkidle',{timeout:2000})

})
test("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.fill("#writeArea","iam downloading the file")
    let [downloadfile]=await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log("file downloaded successfully");

})

test.only("custom waits",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForFunction(()=>{
        return document.readyState == 'complete'
    })
    await page.locator("#twotabsearchtextbox").fill("iphone")
    await page.waitForTimeout(2000)
})