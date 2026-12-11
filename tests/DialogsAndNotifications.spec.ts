import {test,expect} from '@playwright/test'
test("dialogs",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //Register one dialog handler(page.on() handles all dialogs in this test)
    page.on("dialog",async(dialog)=>{
        if(dialog.type() === "alert"){
        expect(dialog.message()).toContain("I am an alert box!")  //verify the alert message
        await dialog.accept()                                    //close the dialog by accepting
        }else if(dialog.type() === "confirm"){
         expect(dialog.message()).toContain("Press a button!")  //verify the confirm message 
        await dialog.accept()                                   //close the dialog by accepting
       // await dialog.dismiss()                                //close the dialog by dismmissing
        }else if(dialog.type() === "prompt"){
        expect(dialog.message()).toContain("Please enter your name:")//verify prompt message
        expect(dialog.defaultValue()).toContain("Harry Potter")//checks the default value of the prompt
        await dialog.accept("John") //closing the dialog by entering and accepting
        }
    })
    // 1.Alert
    await page.locator("#alertBtn").click() //open alert dialog
    await page.waitForTimeout(2000)
    //2.confirm
    await page.locator("#confirmBtn").click() //open confirmation dialog
     await page.waitForTimeout(2000)
    //3.prompt
     await page.locator("#promptBtn").click() //open prompt dialog
      await page.waitForTimeout(2000)
})
test.only("handling browser notifications",async({browser})=>{
    //step 1 : create browser cotext with notification permission

    let context = await browser.newContext({
        permissions : ['notifications']
    })

    //step 2 : create a new page
    let page = await context.newPage()

    await page.goto("https://mdn.github.io/dom-examples/to-do-notifications/")

    //step 3 : check the notification permisiion
    let permission = await page.evaluate(()=>{
        return Notification.permission;  //granted
    })
    expect(permission).toBe('granted')
    console.log("Notification permission",permission);
    await context.close();
    
})