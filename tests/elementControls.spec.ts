import {Locator, test} from '@playwright/test'
test("fillMethod",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    //syntax 1
    await page.locator("input#small-searchterms").fill("computers")
    await page.locator("input#small-searchterms").fill("build your own computer")
    //syntax 2
    page.fill("input#small-searchterms","virtual card")
})
test("typemethod",async({page})=>{
      await page.goto("https://demowebshop.tricentis.com/")
      //syntax1
      await page.locator("input#small-searchterms").type("computers")
    await page.locator("input#small-searchterms").type("build your own computer")
    //syntax 2 
   page.type("input#small-searchterms","virtual card")
})
test("clickMethods",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/") 
        await page.locator("input#small-searchterms").fill("computers")
        //synatx 1
        await page.locator("[value='Search']").click()
        //syntax 2
        await page.click("[value='Search']")
})
test("clearMethods",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/") 
        await page.locator("input#small-searchterms").type("computers")
        await page.locator("input#small-searchterms").clear()
         await page.locator("input#small-searchterms").type("buildypurcomputer")
        
})

test("inputvalueMethods",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/") 
        await page.locator("input#small-searchterms").type("computers")
        let text=await page.locator("input#small-searchterms").inputValue()
        console.log(text);      
        
})

test("innertextMethod",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/") 
        let eletext =await page.locator("//a[text()='Build your own cheap computer']").innerText()
        console.log(eletext);
              
})
test("textContent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/") 
let text = await page.locator("//a[text()='$25 Virtual Gift Card']").textContent()
console.log(text);
})
test("allInnerText",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/") 
   let allproducts=await page.locator(".product-title").allInnerTexts()
   console.log(allproducts);
   
})
test("allTextContents",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/") 
   let allproducts=await page.locator(".product-title").allTextContents()
   console.log(allproducts);
   
})
test("getAttribute",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/") 
   let tf= page.locator("#small-searchterms")
   console.log(await tf.getAttribute("type"));
   console.log(await tf.getAttribute("class"));
   console.log(await tf.getAttribute("type"));
   console.log(await tf.getAttribute("name"));
   
})
test("all",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/") 
   let allProducts =await page.locator(".product-title").all()
   console.log(allProducts);
   for( let product of allProducts){
    console.log(await product.innerText());
    
   }
   
})
test("isvisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    await page.waitForTimeout(2000)
    let img=await page.locator("[alt='Sauce Labs Backpack']")
    console.log(await img.isVisible());
    
})
test("isEnabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("poojamula123")
    await page.locator("[name='pass']").fill("pooja@#$")
    await page.waitForTimeout(3000)
    let button= page.locator("[aria-label='Log In']")
    console.log(await button.isEnabled());
})

test("isDisabled",async({page})=>{
     await page.goto("https://www.instagram.com/")
     await page.locator("[name='email']").fill("poojamula123")
    await page.locator("[name='pass']").fill("pooja@#$")
    await page.waitForTimeout(3000)
    let button= page.locator("[aria-label='Log In']")
    console.log(await button.isDisabled());
})
test("IsEditable",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/") 
   let textfield= page.locator("input#small-searchterms")
   console.log(await textfield.isEditable());
    
})

test.only("waitFor",async({page})=>{
    
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    let img:Locator = page.locator("[alt='Sauce Labs Backpack']")
    await page.locator("[alt='Sauce Labs Backpack']").waitFor({state:"visible",timeout:2000})
    console.log(await img.isVisible());
})




