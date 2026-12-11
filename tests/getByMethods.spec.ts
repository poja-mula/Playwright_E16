import {test} from '@playwright/test'
test("getByMethods",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //getByLabel
    await page.getByLabel("Name").fill("pooja")
    //getByPalceholder
    await page.getByPlaceholder("Enter Your Email").type("pooja@gmail.com")
    //getByText
    await page.getByText("Register").last().click()
    //getByAltText
    await page.getByAltText("signin").click()
    // await page.goto("https://demowebshop.tricentis.com/")
    // await page.getByAltText("Tricentis Demo Web Shop").click()
    //click on with tool tip element
    await page.getByText("With ToolTip").click()
    //getByTitle
    await page.getByTitle("Enter your Name").fill("pooja")
    await page.goto("https://demowebshop.tricentis.com/")
    //getByRole
   await page.getByRole("button",{name:'Search'}).click();
   //getByTestId
   await page.goto("https://www.saucedemo.com/")
   await page.getByTestId("username").fill("pooja")

})