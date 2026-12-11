/**
 * Test Case: User registration flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to the application
 * 2) Open My Account and Register
 * 3) Complete registration with unique customer data
 * 4) Verify account creation confirmation
 * 5) Continue and verify My Account navigation
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { RegisterPage } from "../../pages/RegisterPage";
import { AccountSuccessPage } from "../../pages/AccountSuccessPage";

test("Successful customer registration @master @sanity @regression @web", async ({
    homePage,
}) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`;
    const telephone = "1234567890";
    const password = RandomDataUtil.getPassword(12);
    let registerPage!: RegisterPage;
    let accountSuccessPage!: AccountSuccessPage;

    await test.step("1) Navigate to My Account and Register", async () => {
        registerPage = await homePage.clickRegister();

        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    });

    await test.step("2) Submit valid customer registration", async () => {
        accountSuccessPage = await registerPage.register(
            firstName,
            lastName,
            email,
            telephone,
            password,
        );

        expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();
    });

    await test.step("3) Continue to the newly created account", async () => {
        const myAccountPage = await accountSuccessPage.clickContinue();

        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log("✅ Customer registration and account navigation completed successfully!");
});
