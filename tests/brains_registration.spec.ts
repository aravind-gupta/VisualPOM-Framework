import {test, expect } from "../src/Fixture/fixture";
import registration from "../src/Testdata/registration.json";

test.describe("Registration Page Tests", () => {    
    
    test.describe("Checking All the Fields Are Visible", () => {

        test("TC-01: Should display dashboard title and body", async ({ appActions,page }) => {
            const sp = appActions.signup.signup_pageInstance;
            await expect(sp.verifyDashTitle).toBeVisible();
            await expect(sp.verifyDashBody).toBeVisible();
            await expect(page).toHaveScreenshot("dashboard-title-body.png", { fullPage: true, maxDiffPixels: 100 });
        });

        test("TC-02: Should display the registration form title", async ({ appActions }) => {
            const sp = appActions.signup.signup_pageInstance;
            await expect(sp.verifyFormTitile).toBeVisible();
            await expect(sp.verifyFormTitile).toHaveScreenshot("form-title.png", { maxDiffPixels: 50 });
        });

        test("TC-03: Should display all form fields", async ({ appActions,page }) => {
            const sp = appActions.signup.signup_pageInstance;
            await expect(sp.verifyName).toBeVisible();
            await expect(sp.verifySelectCountry).toBeVisible();
            await expect(sp.verifySelectAccountType).toBeVisible();
            await expect(sp.verifyEmail).toBeVisible();
            await expect(sp.VerifyPassword).toBeVisible();
            await expect(sp.verifyConfirmPAssword).toBeVisible();
            await expect(sp.verifySignupButton).toBeVisible();
            await expect(page).toHaveScreenshot("all-form-fields.png", { fullPage: true, maxDiffPixels: 100 });
        });

    });

    
    test.describe("Registration Journey", () => {

        test("TC-01: Should register successfully with valid Personal user", async ({ appActions, page }) => {
            const user = registration.validUser;

            await appActions.signup.checFormName(user.name);
            await appActions.signup.checkselctCountry(user.country);
            await appActions.signup.checkAccountType(user.accountType);
            await appActions.signup.checkEmailField(user.email);
            await appActions.signup.chekPasswordField(user.password);
            await appActions.signup.checkConfirmPAssword(user.confirmPassword);
            await appActions.signup.checksubmitButton();
            await expect(page).toHaveScreenshot("filled-form-personal-user.png", { fullPage: true, maxDiffPixels: 100 });

            await expect(page.locator("//h2[@class='text-xl font-oswald mb-3 uppercase not-odd:font-bold']")).toBeVisible();
            await expect(page).toHaveScreenshot("registration-success.png", { fullPage: true, maxDiffPixels: 100 });
        });

    
    
    test.describe("Checking the Filled Dropdown", () => {

        test("TC-01: Should select every country from the dropdown", async ({ appActions }) => {
            const sp = appActions.signup.signup_pageInstance;

            for (const country of registration.dropdowns.countries) {
                await appActions.signup.checkselctCountry(country);
                await expect(sp.verifySelectCountry).toHaveValue(country);
            }
            await expect(sp.verifySelectCountry).toHaveScreenshot("country-dropdown-last-selected.png", { maxDiffPixels: 50 });
        });

        test("TC-02: Should select every account type from the dropdown", async ({ appActions }) => {
            const sp = appActions.signup.signup_pageInstance;

            for (const type of registration.dropdowns.accountTypes) {
                await appActions.signup.checkAccountType(type);
                await expect(sp.verifySelectAccountType).toHaveValue(type);
            }
            await expect(sp.verifySelectAccountType).toHaveScreenshot("account-type-dropdown-last-selected.png", { maxDiffPixels: 50 });
        });

    });


    });

});