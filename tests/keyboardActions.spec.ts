import {test} from '@playwright/test'
test("Keyboard actions",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
// //using keyboard.type()
// await page.locator("#name").click()
// await page.keyboard.type("pooja")
// await page.waitForTimeout(2000)
// //using locator
// await page.locator("#email").type("pooja@gmail.com")
// await page.waitForTimeout(2000)

//insertText()
// await page.locator("#name").click()
// await page.keyboard.insertText("pooja")
//  await page.waitForTimeout(2000)

 //press() --It presses the kety as well as release the key
//  await page.keyboard.press('Tab')
//  await page.keyboard.type("pooja@gmail.com")
//  await page.waitForTimeout(2000)
//  await page.keyboard.press("Control+A")
//   await page.waitForTimeout(2000)
//    await page.keyboard.press("Control+C")
//     await page.waitForTimeout(2000)
//    await page.keyboard.press('Tab')
//     await page.keyboard.press("Control+V")
//      await page.waitForTimeout(2000)
//      await page.locator("#name").press('Space')
//      await page.keyboard.type("M")

//using down() and up()
await page.locator("#name").click()
await page.keyboard.type("Hello")
await page.waitForTimeout(2000)
await page.keyboard.down("Space")
await page.keyboard.up("Space")
await page.waitForTimeout(2000)
await page.keyboard.down("M")
await page.keyboard.up("M")
await page.waitForTimeout(2000)
})
test.only("keyboard scrolling",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(2000)
    await page.keyboard.press("ArrowDown")
     await page.waitForTimeout(2000)
    await page.keyboard.press("ArrowDown")
     await page.waitForTimeout(2000)
     await page.keyboard.press("ArrowUp")
    await page.waitForTimeout(2000)

    //scrolling down
    for(let i = 1;i<=15;i++){
        await page.keyboard.press("ArrowDown")
    }
    //scrolling up
    for(let j = 1;j<=15;j++){
        await page.keyboard.press("ArrowUp")
    }
     await page.waitForTimeout(3000)
})