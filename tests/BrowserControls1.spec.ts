import {chromium, test} from '@playwright/test'
test("browserControls",async({page})=>{
    await page.goto("https://www.google.com/")

    //fetch the viewport size
    let size=page.viewportSize()
    console.log(size)

    //set the view portsize
     await page.setViewportSize({width:1000,height:500})
     let size1 = page.viewportSize()
     console.log(size1)

     //fetch the title
     console.log(await page.title())

     //fetch the url
     console.log( page.url())
})

test("contextCookies",async({browser})=>{
     let context1= await browser.newContext()
     let page1 = await context1.newPage()
     await page1.goto("https://www.flipkart.com/")
     console.log(await context1.cookies())

     let context2= await browser.newContext()
     let page2 = await context2.newPage()
     await page2.goto("https://demowebshop.tricentis.com/")
     console.log(await context2.cookies())

})

test("browserinstance",async()=>{
    let browser = await chromium.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.facebook.com/")
    await page.waitForTimeout(5000)
    //close the browser
    browser.close()
})

test.only("screenshot",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await page.screenshot({path:"screenshot1/fbscreenshot.png"})
    //to take multiple screenshots
    let time=new Date().getTime()
    await page.screenshot({path:`screenshot1/-page-${time}.png`})
})