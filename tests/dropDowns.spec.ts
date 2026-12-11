import {test} from '@playwright/test'
test("Standard Dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.waitForTimeout(2000)
    //Selecting by value
    await page.locator("#country_code").selectOption({value:'+14'})
     await page.waitForTimeout(2000)
     //selecting by label
     await page.locator("#country_code").selectOption({label:'+01'})
      await page.waitForTimeout(2000)
      //Selecting by index
      await page.locator("#country_code").selectOption({index: 0})
      await page.waitForTimeout(2000)
      //To fetch all the options
      let options = await page.locator("#country_code").allTextContents()
      console.log(options);
      //To fetch selected option
      let selectedOption = await page.locator("#country_code").inputValue()
      console.log(selectedOption);
      //to fetch the visible text
      let selectedText = await page.locator("#country_code").textContent()
      console.log(selectedText);

})
test("MultiSelect Dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.waitForTimeout(2000)
    //Selecting by value
    await page.locator("#select-multiple-native").selectOption([
        {value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"},
        {value:"Mens Casual Premium Slim Fit T-Shirts "},
        {value:"Mens Cotton Jacket"}
    ])
        await page.waitForTimeout(3000)
    //Selecting by label
     await page.locator("#select-multiple-native").selectOption([
        {label:"Mens Casual Slim Fit..."},
        {label:"John Hardy Women's L..."},
        {label:"Solid Gold Petite Mi..."}
     ])
      await page.waitForTimeout(3000)

      //deselect the options
      await page.locator("#select-multiple-native").selectOption(["Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops","Mens Casual Premium Slim Fit T-Shirts "])
         await page.waitForTimeout(3000)
     //deselect all options
     await page.locator("#select-multiple-native").selectOption([])  
      await page.waitForTimeout(3000)
})
test("Custom Dropdown",async({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#selectOne").click()
    await page.getByText("Mr.",{exact:true}).click()
          await page.waitForTimeout(3000)
})
test.only("auto suggestions",async({page})=>{
await page.goto("https://www.google.com/")
await page.locator("#ti6dpd").fill("bang")
let suggestions = await page.locator("[role='option']").all()
for(let suggestion of suggestions){
    let text = await suggestion.textContent()
    if(text?.includes("Bengaluru — City in Karnataka")){
        await suggestion.click()
    }
}
   await page.waitForTimeout(5000)

})