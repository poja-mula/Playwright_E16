import {test} from '@playwright/test'
test("getByMethodss",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //getByLabel
    await page.getByLabel("Name").fill("pooja")
    //getByPlaceholder
    await page.getByPlaceholder("Enter Your Email").fill("pooja@gmail.com")
    //getByText
    await page.getByText("Register").last().click()
    //getByAltText
    await page.getByAltText("signin").click()

    await page.getByText("With ToolTip").click()
    //getByTitle
    await page.getByTitle("Enter your Name").fill("ramu")
     //getByRole
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("button",{name:"Search"}).click()
    //getByTestId
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("sita")
})