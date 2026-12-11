import {test} from '@playwright/test'
test("cssSelector",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//cssSelector
await page.locator("input[value='Search store']").fill("computers")
//id
await page.locator("input#small-searchterms").fill("bags")
//classname
await page.goto("https://www.saucedemo.com/")
await page.locator("input.submit-button").click()
})

test.only("xpathSelector",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //xpath by attribute
    await page.locator("//input[@placeholder='Enter your name']").fill("ramu")
    //xpath by text()
   // await page.locator("//button[text()='Register']").click()
    //xpath By contains
    await page.locator("//input[contains(@placeholder,'Email')]").fill("ramu@gmail.com")
    await page.locator("//button[contains(text(),'R')]").click()
    await page.goto("https://demowebshop.tricentis.com/")
    //xpath by multiple attributes
    await page.locator("//input[@type='text' and @value='Search store' ]").fill("computers")
    //await page.locator("//a[@class='ico-register' and text()='Register']").click()

    //xpath by surroundings
    await page.locator("//a[text()='14.1-inch Laptop']/../..//input[@type='button']").click()
    //xpath by axes
    await page.locator("//a[text()='Build your own cheap computer']/parent::h2/following-sibling::div[@class='add-info']/child::div[@class='buttons']/input").click()
    //xpath by indexing 
    await page.locator("(//input[@type='button'])[6]").click()
})