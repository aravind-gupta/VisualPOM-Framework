// Impoerted the Page Class from PlaywrighTest and importing the Custom Class from Page.
import { Page } from "@playwright/test";
import { SignupPage } from "../Page/brains_registration";


export class SignupAction {
    readonly signup_pageInstance: SignupPage;

// Initializing the SignupPage and passing the browser 'page' to it.
// This ensures that all actions happen on the current browser tab.
    constructor(page: Page) {
        this.signup_pageInstance = new SignupPage(page);
    }

// Go to Website
   async navigateTo(url: string): Promise<void> {
        await this.signup_pageInstance.page.goto(url);
        await this.signup_pageInstance.page.waitForLoadState("load");
    }
// Here i have created function for the Titile and Body
    async checkTitleandBody(){
        await this.signup_pageInstance.page.waitForLoadState("domcontentloaded");
        await this.signup_pageInstance.verifyFormTitile.isVisible();
        await this.signup_pageInstance.verifyDashBody.isVisible();

    }
// Here i have Verifies the Registration Form titile
    async checkformTitle(){
        await this.signup_pageInstance.page.waitForLoadState("domcontentloaded");
        await this.signup_pageInstance.verifyFormTitile.isVisible();
    }
// Here i have verified the name and clear and fill the form

    async checFormName(name:string):Promise<void>{
        await this.signup_pageInstance.verifyName.clear();
        await this.signup_pageInstance.verifyName.fill(name);

    }
// Here i have verified the country dropdown and used the selectOption Method
    async checkselctCountry(country:string):Promise<void>{
        await this.signup_pageInstance.verifySelectCountry.selectOption({label:country})
    }
// Here i have verified the select account and used selectOption method to fill
    async checkAccountType(account:string):Promise<void>{
        await this.signup_pageInstance.verifySelectAccountType.selectOption({label:account})
    }
// here I have used the .clear and .fill method
    async checkEmailField(email:string):Promise<void>{
        await this.signup_pageInstance.verifyEmail.clear();
        await this.signup_pageInstance.verifyEmail.fill(email);
    }
// here i have use the .clear and .fill method for the password
    async chekPasswordField(password:string):Promise<void>{
        await this.signup_pageInstance.VerifyPassword.clear();
        await this.signup_pageInstance.VerifyPassword.fill(password);
    }
// here i have use the .clear and .fill method for the Confirm Pasword

    async checkConfirmPAssword(confirm_password:string):Promise<void>{
        await this.signup_pageInstance.verifyConfirmPAssword.clear();
        await this.signup_pageInstance.verifyConfirmPAssword.fill(confirm_password);

    }

//  here i have verified and cliked on the button
    async checksubmitButton(){
        await this.signup_pageInstance.verifySignupButton.isVisible();
        await this.signup_pageInstance.verifySignupButton.click()
        await this.signup_pageInstance.page.waitForLoadState("networkidle");
    }
    
}


