import {test,expect} from '@playwright/test'
import path from 'path'
import fs from 'fs'
test("upload files",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //uploading single file
    await page.locator("#singleFileInput").setInputFiles("C:/Users/pooja/OneDrive/Desktop/M80SamplePage.html")
    await page.locator("//button[text()='Upload Single File']").click()
    await page.waitForTimeout(5000)
    //multiple files
    await page.locator("#multipleFilesInput").setInputFiles([
        "C:/Users/pooja/OneDrive/Desktop/M80SamplePage.html",
        "C:/Users/pooja/OneDrive/Desktop/hiddenele.html"
    ])
    await page.locator("//button[text()='Upload Multiple Files']").click()
     await page.waitForTimeout(3000)

     //remove uploaded files
     //multiple files
     await page.locator("#multipleFilesInput").setInputFiles([])
     await page.locator("//button[text()='Upload Multiple Files']").click()
      await page.waitForTimeout(5000)

})
test.only("download files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("My downloaded file")
    //change the file filename
    await page.locator("#fileName").fill("newFile.txt")
    let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename()); //filname suggested by the site
    let downloadfolder = "C:/Users/pooja/OneDrive/Desktop/PlayWright_M18/downloadFiles"

    //get the downloaded filename
    let filename = downloadfile.suggestedFilename()
    //create the complete filepath
    let filepath = path.join(downloadfolder,filename)
    //save the download file
    await downloadfile.saveAs(filepath)

    //Read the downloaded file
    let data = fs.readFileSync(filepath,'utf-8')
    
})