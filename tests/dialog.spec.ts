import {test,expect} from '@playwright/test'
test("dialogues",async({page})=>{
test.only("All dialogs", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register ONE dialog handler (page.on handles all dialogs in this test)
  page.on("dialog", async (dialog) => {
    console.log("Dialog type is:", dialog.type());   // returns type of the dialog
    console.log("Dialog text:", dialog.message());   // returns message from dialog

    if (dialog.type() === "alert") {
      expect(dialog.message()).toContain("I am an alert box!");   // verify alert message
      await dialog.accept();                                      // close dialog by accepting
    } else if (dialog.type() === "confirm") {
      expect(dialog.message()).toContain("Press a button!");      // verify confirm message
      await dialog.accept();                                      // close dialog by accepting
      // await dialog.dismiss();                                  // close dialog by dismissing
    } else if (dialog.type() === "prompt") {
      expect(dialog.message()).toContain("Please enter your name:");   // verify prompt message
      expect(dialog.defaultValue()).toContain("Harry Potter");         // checks default value of the prompt
      await dialog.accept("John");                                     // close dialog by entering text and accepting
    }
  });

  // 1. Alert
  await page.locator("#alertBtn").click();     // Opens alert dialog

  // 2. Confirm
  await page.locator("#confirmBtn").click();   // Opens confirmation dialog
  await expect(page.locator("#demo")).toHaveText("You pressed OK!");   // verify result after accepting

  // 3. Prompt
  await page.locator("#promptBtn").click();    // Opens prompt dialog
  await expect(page.locator("#demo")).toHaveText("Hello John! How are you today?");   // verify entered name is shown
});

})
test("parctice",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    
})