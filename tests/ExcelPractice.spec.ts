import {expect,test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("read single data",async({})=>{
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/singleData.xlsx"))
    let sheet= book.getWorksheet("singledata")

    let data1= sheet!.getRow(2).getCell(1).toString()
    console.log(data1);

    let data2= sheet!.getRow(2).getCell(2).toString()
    console.log(data2);

    let data3=  sheet!.getRow(2).getCell(3).toString()
    console.log(data3);
})

test.describe("Print multiple data from Excel", () => {
    const totalRows = 3   // number of data rows in Excel (rows 2, 3, 4)
    for (let row = 2; row <= totalRows + 1; row++) {
        test(Print Excel row ${row}, async () => {

            // open the Excel file
            let book = new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
            let sheet = book.getWorksheet("mutipledata")

            // read this row, column by column
            for (let column = 1; column <= sheet!.actualColumnCount; column++) {
                let data = sheet!.getRow(row).getCell(column).toString()
                console.log(data)
            }
        })
    }
})

test("Login with single data from Excel", async ({ page }) => {
    // 1. Read the Excel file
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("singledata")
   
    // 2. Store the cell values in variables
    let url = sheet!.getRow(2).getCell(1).toString()        
    let username = sheet!.getRow(2).getCell(2).toString()   
    let password = sheet!.getRow(2).getCell(3).toString()   

    // 3. Use the variables in the application
    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()

    // 4. Verify the login worked
    await expect(page).toHaveURL(/inventory/)
})

test.describe.only("Login with multiple data from Excel", () => {

    const totalRows = 3   // number of data rows in Excel (rows 2, 3, 4)

    for (let row = 2; row <= totalRows + 1; row++) {

        test(Login with Excel row ${row}, async ({ page }) => {

            // open the Excel file
            let book = new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
            let sheet = book.getWorksheet("mutipledata")

            // read this row
            let url = sheet!.getRow(row).getCell(1).toString()
            let username = sheet!.getRow(row).getCell(2).toString()
            let password = sheet!.getRow(row).getCell(3).toString()

            // enter the data in the application
            await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(password)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(/inventory/)
            
        })
    }
})