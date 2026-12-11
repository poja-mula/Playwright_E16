import { Locator,Page } from "@playwright/test";
class RegisterPage {
     
  page: Page;
 firstName: Locator;
  lastName: Locator;
  email: Locator;
  maleRadio: Locator;
  femaleRadio: Locator;
  otherRadio: Locator;
  mobile: Locator;
  dobInput: Locator;
  monthSelect: Locator;
  yearSelect: Locator;
  dateSelect:Locator;
  subjectsInput: Locator;
  sportsCheckbox: Locator;
  readingCheckbox: Locator;
  musicCheckbox: Locator;
  uploadfile: Locator;
  currentAddress: Locator;
  stateDropdown: Locator;
  cityDropdown: Locator;
  submitButton: Locator;
  confirmationTitle: Locator;

   constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    // The real <input> is hidden on DemoQA, so we click the visible label
  
    this.femaleRadio = page.locator('#gender-radio-2');  this.maleRadio = page.locator('#gender-radio-1');
    this.otherRadio = page.locator('#gender-radio-3');
    this.mobile = page.locator('#userNumber');
    this.dobInput = page.locator('#dateOfBirthInput');
    this.monthSelect = page.locator('.react-datepicker__month-select');
    this.yearSelect = page.locator('.react-datepicker__year-select');
    this.dateSelect=page.locator(".react-datepicker_day:not(.react-datepicker_day--outside-month)")
    this.subjectsInput = page.locator('#subjectsInput');
    this.sportsCheckbox = page.locator('label[for="hobbies-checkbox-1"]');
    this.readingCheckbox = page.locator('label[for="hobbies-checkbox-2"]');
    this.musicCheckbox = page.locator('label[for="hobbies-checkbox-3"]');
    this.uploadfile = page.locator('#uploadPicture');
    this.currentAddress = page.locator('#currentAddress');
    this.stateDropdown = page.locator('#state');
    this.cityDropdown = page.locator('#city');
    this.submitButton = page.locator('#submit');
    this.confirmationTitle = page.locator('#example-modal-sizes-title-lg');
  }


  async launchURl(url:string){
        await this.page.goto(url)
    }
    async enterdetails(name:string,lastName:string,email:string){
        await this.firstName.fill(name)
        await this.lastName.fill(lastName)
        await this.email.fill(email)
    }
     async selectgender(gender:string){
        if(gender === "Male"){
            await this.maleRadio.click()
        }
        else if(gender === "Female"){
            await this.femaleRadio.click()
        }
        else if (gender === "Others"){
            await this.otherRadio.click()
        }
    }
    async enterMobileNo(mobileno:string){
        await this.mobile.fill(mobileno)
    }
    
    async selectdate(year:string,month:string,date:string){
        await this.dobInput.click()
        await this.yearSelect.selectOption({label:year})
        await this.monthSelect.selectOption({value:month})
        await this.dateSelect.getByText(date).click()
    }    
    async selectSubject(subject:string){
        await this.subjectsInput.fill(subject)
        await this.page.keyboard.press("Enter")
    }
     async selectHobbies(hobbies:string[]) {
    for (const hobby of hobbies) {
      if (hobby === "Sports") {
        await this.sportsCheckbox.click();
      } else if (hobby === "Reading") {
        await this.readingCheckbox.click();
      } else if (hobby === "Music") {
        await this.musicCheckbox.click();
      }
    }
  }
  async file(filePath:string){
      await this.uploadfile.setInputFiles(filePath);
  }

  async enteraddress(address:string){
    await this.currentAddress.fill(address)
  }

   async selectStateAndCity(state:string,city:string){
    await this.stateDropdown.click()
    await this.page.getByText(state,{exact:true}).click()
   
    await this.cityDropdown.click()
    await this.page.getByText(city,{exact:true}).first().click()
  }

   async submitform(){
    await this.submitButton.click()
  }
}

export default RegisterPage