import {test,expect} from "@playwright/test";
import RegisterPage from "../pages/DemoForm";
import data from "./TestData/demoqa.json";


test("DemoQA Registration Form", async ({ page }) => {
   let registerpage= new RegisterPage(page)
  await registerpage.launchURl(data.url)
 await  registerpage.enterdetails(data.name,data.lastname,data.email)
   await registerpage.selectgender(data.gender)
   await registerpage.enterMobileNo(data.mob)
  await registerpage.selectdate(data.year,data.month,data.day)
await registerpage.selectSubject(data.subject)
await registerpage.selectHobbies(data.hobbies)
await registerpage.file(data.picturepath)
await registerpage.enteraddress(data.address)
await registerpage.selectStateAndCity(data.state,data.city)
await registerpage.submitform()
});