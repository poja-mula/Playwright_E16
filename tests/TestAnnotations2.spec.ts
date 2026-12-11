import {test} from '@playwright/test'
test.only("test1",async({page})=>{ 
await page.goto("https://www.flipkart.com/")
console.log("test 1")
})

test("test2",async({page})=>{

    console.log("test 2")
})

test("test3",async({page})=>{
    console.log("test 3")
})

test.describe("LoginTest",()=>{
    test("validCredentials",()=>{
        console.log("Valid test")
    })
    test("invalidcredential",()=>{
        console.log("invalid test")
    })
})

test("timeout2",async({page})=>{
    //test.setTimeout(60000)
    // await page.goto("https:")
})