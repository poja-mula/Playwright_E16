import {test,expect} from '@playwright/test'
// test("customDropdown",async({page})=>{
//     await page.goto("https://www.amazon.in/s?k=shoes&crid=GN9SJ0IXOOYX&sprefix=shoes%2Caps%2C312&ref=nb_sb_noss_2")
//     await page.locator("#s-result-sort-select").click()
//     await page.locator("[class='a-dropdown-link']").first().waitFor()
//     let options = await page.locator("[class='a-dropdown-link']").all()
//     for(let option of options){
//         let text = await option.textContent()
//         if(text?.includes("Avg")){
//             await option.click()
//         }
//     }
//     page.waitForTimeout(3000)
// })



// test("Handling Custom Dropdown", async ({ page }) => {

//     // Navigate to application
//     await page.goto("https://demoqa.com/select-menu");

//     // Click the custom dropdown
//     await page.locator("#selectOne").click();

//     // Select the required option
//     await page.getByText("Mr.", { exact: true }).click();

    
// });



// test("Handling Auto Suggestion Dropdown", async ({ page }) => {

//     await page.goto("https://www.google.com");
//     await page.locator("textarea[name='q']").fill("Banga");
//     let suggestions = await page.locator("ul[role='listbox'] li").all();
//     for (let suggestion of suggestions) {
//         let text = await suggestion.textContent();
//         if (text?.includes("Bangalore")) {
//             await suggestion.click();
//             break;
//         }
//     }

// });

test("ddialogues",async({page})=>{
   
        await page.goto("https://testautomationpractice.blogspot.com/")

        // Register ONE dialog handler (page.on handles all dialogs in this test)
        page.on("dialog",async(dialog)=>{
            if (dialog.type() === "alert") {
                  expect(dialog.message()).toContain("I am an alert box!");   // verify alert message
                  await dialog.accept();                                      // close dialog by accepting
                }else if (dialog.type() === "confirm") {
      expect(dialog.message()).toContain("Press a button!");      // verify confirm message
      await dialog.accept();                                      // close dialog by accepting
      // await dialog.dismiss();                                  // close dialog by dismissing
    } else if (dialog.type() === "prompt") {
      expect(dialog.message()).toContain("Please enter your name:");   // verify prompt message
      expect(dialog.defaultValue()).toContain("Harry Potter");         // checks default value of the prompt
      await dialog.accept("John");                                     // close dialog by entering text and accepting
    }
        })
         // 1. Alert
  await page.locator("#alertBtn").click();     // Opens alert dialog

  // 2. Confirm
  await page.locator("#confirmBtn").click();   // Opens confirmation dialog
  await expect(page.locator("#demo")).toHaveText("You pressed OK!");   // verify result after accepting

  // 3. Prompt
  await page.locator("#promptBtn").click();    // Opens prompt dialog
  await expect(page.locator("#demo")).toHaveText("Hello John! How are you today?");   // verify entered name is shown
    })

    


test('Handling browser notifications', async ({ browser }) => {

    // Step 1: Create browser context with notification permission
    const context = await browser.newContext({
        permissions: ['notifications']
    });

    // Step 2: Create a new page
    const page = await context.newPage();

    // Step 3: Open notification application
    await page.goto('https://mdn.github.io/dom-examples/to-do-notifications/');

    // Step 4: Check notification permission
    const permission = await page.evaluate(() => {
        return Notification.permission;
    });

    // Step 5: Verify permission is granted
    expect(permission).toBe('granted');

    console.log('Notification permission:', permission);

    await context.close();
});

import {expect, test} from "@playwright/test"
import fs from "fs"

 const jsonpath="testdata/singlesetData.json"//-->single set 

//const jsonpath="testdata/multipleData.json" //-->multiple set of data

 //const jsonpath="testdata/ValidAndInvalidData.json" //-->validandinvalid set 
 let data=JSON.parse(fs.readFileSync(jsonpath,'utf-8'))

// test("Single data",async({})=>{
//    console.log(data.url)
//    console.log(data.username)
//    console.log(data.password)
// })

// test.describe("multiple data", () => {
//   for (const d of data) {
//     test(`multiple data - ${d.username}`, async ({ }) => {
//       console.log(d.url)
//       console.log(d.username)
//       console.log(d.password)
//     })
//   }
// })
 
//   test.only("Saucedemo Login with single data",async({page})=>{
//   await page.goto(data.url)
//   await page.fill("#user-name", data.username)
//   await page.fill("#password", data.password)
//   await page.click("#login-button")
//   await expect(page).toHaveURL(/inventory/)
// })

// test.describe("Saucedemo login with multiple data", () => {
//   for (const { url, username, password } of data) {
//     test(`Login with ${username}`, async ({ page }) => {
//       await page.goto(url)
//       // Fill login form
//       await page.locator("#user-name").fill(username)
//       await page.locator("#password").fill(password)
//       await page.locator("#login-button").click()
//       await expect(page).toHaveURL(/inventory/)
//     })
//   }
// })



test.describe("Saucedemo login with valid and invalid data", () => {

  // ---------- VALID DATA ----------
  for (const  { url, username, password } of data.valid) {
  

    test(`Valid login - ${username}`, async ({ page }) => {
      await page.goto(url)
      await page.locator("#user-name").fill(username)
      await page.locator("#password").fill(password)
      await page.locator("#login-button").click()
      await expect(page).toHaveURL(/inventory/)
    })
  }

  // ---------- INVALID DATA ----------
  for (const { url, username, password } of data.invalid) {
     
    test(`Invalid login - ${username}`, async ({ page }) => {
      await page.goto(url)
      await page.locator("#user-name").fill(username)
      await page.locator("#password").fill(password)
      await page.locator("#login-button").click()
      await expect(page.locator('[data-test="error"]')).toBeVisible()
    })
  }
})

