import {expect, test} from '@playwright/test'
test("Single frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
  //  await page.locator("[name='mytext1']").fill("hello")
  //approach 1
//   let frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame1'})
//  await  frame1!.locator("[name='mytext1']").fill("hiii")
//  await page.waitForTimeout(3000)

 //aproach 2
  let frame2 = page.frameLocator("[src='frame_2.html']")
  await frame2!.locator("[name='mytext2']").fill("pooja")
  await page.waitForTimeout(3000)

  //approach 3 
  let frame1 = page.locator("[src='frame_1.html']").contentFrame()
  await frame1!.locator("[name='mytext1']").fill("hello")
   await page.waitForTimeout(3000)
})

test.only("nested frames",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let parentFrame = page.frameLocator("[src='frame_3.html']")
    let innerFrame = parentFrame.frameLocator(" //iframe")
    let radiobutton = innerFrame.locator("(//div[@class='AB7Lab Id5V1'])[1]")
    await radiobutton.check()
    await page.waitForTimeout(3000)
    await expect(radiobutton).toBeChecked()
})