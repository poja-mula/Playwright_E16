import {test} from '@playwright/test'
test("mouse click actions",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
//     //left click()
//     //using mouse.click()
//     let box =(await page.locator("#btn").boundingBox())!
//     await page.mouse.click(box.x,box.y)

//     //using locator.click()
//     await page.locator("#btn").click()

//     //right click()
//     await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
//     let box1 = (await page.locator("#btn_a").boundingBox())!
//     await page.mouse.click(box1.x,box1.y,{button:'right'})
//     //using locator
//    await page.locator("#btn_a").click({button:'right'})

   //double click
   await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
   let box2 = (await page.locator("#btn_a").boundingBox())!
  //  await page.mouse.click(box2.x,box2.y,{clickCount:2})
  await page.mouse.dblclick(box2.x,box2.y);

  //using locator
  await page.locator("#btn_a").click({clickCount:2})

})
test("click And Hold",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
  await page.locator("#circle").hover()
  await page.mouse.down()
  await page.waitForTimeout(2000)
  await page.mouse.up()
  await page.waitForTimeout(2000)

})

test("drag and drop",async({page})=>{
  //using dragTo
  await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
  let source =  page.locator("//div[text()='Mobile Charger']")
  let target = page.locator("//div[text()='Mobile Accessories']/parent::div")
  await source.dragTo(target)
   await page.waitForTimeout(3000)

   //without using dragTO()
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    await page.locator("//div[text()='Mobile Charger']").hover()
    await page.mouse.down()
    await  page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
    await page.mouse.up()

})
test.only("scrolling",async({page})=>{
  await page.goto("https://doodles.google/")
  await page.waitForTimeout(3000)
  await page.mouse.wheel(0,2000)
  await page.waitForTimeout(3000)
  await page.mouse.wheel(0,-2000)

  //scroll to an element
  await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
  await page.waitForTimeout(3000)
})