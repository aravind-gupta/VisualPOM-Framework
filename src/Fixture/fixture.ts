import { test as base } from "@playwright/test";
import { SignupAction } from "../Action/brains_registrationAction";
import  registration from "../Testdata/registration.json"

// Created the App Action Here
type AppActions = {
    signup: SignupAction;
};

// Created the Fixture Type
type Fixtures = {
    gotoBaseUrl: void;
    appActions: AppActions;
};

// Extended Test
export const test = base.extend<Fixtures>({

// Auto-navigates to your registration URL before every test
    gotoBaseUrl: [
        async ({ page }, use) => {
            await page.goto(registration.baseUrl);
            await use();
        },
        { auto: true },
    ],

// Provides SignupAction instance to every test via appActions.signup
    appActions: async ({ page }, use) => {
        await use({
            signup: new SignupAction(page),
        });
    },

});

export { expect } from "@playwright/test";