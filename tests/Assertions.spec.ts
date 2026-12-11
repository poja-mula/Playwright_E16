import {test,expect} from '@playwright/test'
test(" Auto Retrying Assertions",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")

    //toHaveURL() -->only exact match no partial match
    await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")

    //toHAveTitle() -->only exact match no partial match
    await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout:2000})

    //toBeVisible()
    let textfield = page.locator("[name='search']").first()
     await expect(textfield).toBeVisible({timeout:10000})

    //toHaveValue()  -->Accepts an argument represented the expected the value present in input field
     await  textfield.fill("mobiles")
     await expect(textfield).toHaveValue("mobiles")

    //toContainText() --->It willcheck partial or substring visible text
    await expect(page.locator("//a[text()='Wikipedia']")).toContainText("Wiki")

    //tohaveText() --->It checks exact visible text
    await expect(page.locator("//a[text()='Wikipedia']")).toHaveText("Wikipedia")

    //tohavescreenshot() --checks whether the actual screenshot matches the expected screenshot
    await expect(page).toHaveScreenshot("wk.png")

})


test("Non retrying Assertions",async({page})=>{

    // toBe()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.waitForTimeout(2000)
    let title = await page.title()
    expect(title).toBe("DemoApps | Qspiders | Text Box")

    let url = page.url()
    expect(url).toBe("https://demoapps.qspiders.com/ui?scenario=1")

    //toMatch()  -->partial match using regular expression
    expect(url).toMatch("demoapps")
    
    //toContain() -->checks if expected gtext is present in the actual text
    expect(url).toContain("demoapps")

    //toBeGreaterThan() -->checks if the actual number is greater than expected number or not
    let links = await page.locator("a").count()
    expect(links).toBeGreaterThan(10)

    //toBeTruthy -- checks if the actual value is truthy(not empty,false,0,null or undefined)
    let a = "hii"
    expect(a).toBeTruthy()

    //toBeundefined
    let name = "pooja"
    expect(name).toBeUndefined()
})

test("Negating Asertions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    //the test passes only when the condition is false
    //.not.tohaveUrl() --> Checks that the actual url doesnot the expected url
    await expect(page).not.toHaveURL("https://demoapps")

    //.not.toBe() -->checks if the actual value is not eqaul to the expected value
    let title = await page.title()
      expect(title).not.toBe("DemoApps | Qspiders |")
})

test("soft assertions",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1")  
  await expect.soft(page).toHaveURL("https://demoapps.qspiders.com/")
  let tf = page.locator("#name")
  await expect.soft(tf).toBeVisible({timeout:5000})
})

test.only("example of custom assertion messages",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //Assertion with custom message with title
    await expect.soft(page,"page title is inncorect,expected title should be ......").toHaveTitle("DemoApps | Qspiders |")
    //non retrying assertion with custom message
    let url =  page.url()
    expect.soft (url,"url does not match the expected url").toBe("https://flipkart.com")
})