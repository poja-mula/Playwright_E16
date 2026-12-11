import {test,expect} from '@playwright/test'
test("Handling window",async({page})=>{
    await page.goto("https://demoqa.com/browser-windows")
    //wait for page to open
    let newPagePromise = page.waitForEvent('popup')
    //click on new tab b utton
    await page.locator("#tabButton").click()
    //get newly opened page
    let newPage = await newPagePromise;
    //wait for page to load
    await newPage.waitForLoadState();
    //verify heading
    await expect(newPage.locator("#sampleHeading")).toHaveText("This is a sample page")

})
test("Handling Multiple Windows",async({page,context})=>{
    await page.goto("https://demoqa.com/browser-windows")
    let windowPromise = context.waitForEvent('page')
    //click on new window
    await page.locator("#windowButton").click()
    let windowPage = await windowPromise;
    let tabPromise = context.waitForEvent('page')
    //click on tab
    await page.locator("#tabButton").click()
    //get newly opened page
    let tabPage = await tabPromise;
    //wait for pages to load
    await windowPage.waitForLoadState()
    await tabPage.waitForLoadState()
    //get all opened pages
    let allpages = context.pages()
    console.log('total opned window:',allpages.length);
    //verify first new window
    await expect(windowPage.locator("#sampleHeading")).toHaveText("This is a sample page")
    //verify second new window
     await expect(tabPage.locator("#sampleHeading")).toHaveText("This is a sample page")
     //switch to first new window
     await windowPage.bringToFront()
     //switch to second tab
     await tabPage.bringToFront()

})