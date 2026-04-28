// Here I Have imported the Page and Locator Class from Playwright Package
import{Page,Locator} from "@playwright/test"


// Created The SignUp Class and export it and Created the Properties
export class    SignupPage{
    readonly page:Page;
    readonly verifyDashTitle:Locator;
    readonly verifyDashBody:Locator;
    readonly verifyFormTitile:Locator;
    readonly verifyName:Locator;
    readonly verifySelectCountry:Locator;
    readonly verifySelectAccountType:Locator;
    readonly verifyEmail:Locator;
    readonly VerifyPassword:Locator;
    readonly verifyConfirmPAssword:Locator;
    readonly verifySignupButton:Locator;

// Here i Have Created the Constructor and Initilize those properties inside constructor.
    constructor(page:Page){
        this.page= page;
        this.verifyDashTitle=page.getByRole("heading",{name:"QA Practice Site"});
        this.verifyDashBody = page.locator("//p[@class='text-[16px] font-normal text-gray-500 dark:text-gray-400']");
        this.verifyFormTitile=page.locator("//h2[@class='text-xl uppercase font-oswald font-bold mb-5 flex items-center justify-between']");
        this.verifyName=page.locator("//input[@id='name']");
        this.verifySelectCountry=page.locator("//select[@id='country']");
        this.verifySelectAccountType=page.locator("//select[@id='account']");
        this.verifyEmail=page.locator("//input[@id='email']");
        this.VerifyPassword=page.locator("//input[@id='password']");
        this.verifyConfirmPAssword=page.locator("//input[@id='confirm_password']");
        this.verifySignupButton=page.getByRole("button",{name:"SIGNUP"});}
}