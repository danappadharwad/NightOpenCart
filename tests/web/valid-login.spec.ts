/**
 * Test Case: Valid customer login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to the application
 * 2) Open My Account and Login
 * 3) Verify the login page
 * 4) Submit valid configured credentials
 * 5) Verify the My Account page
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Valid customer login @master @sanity @regression @web", async ({
    homePage,
}) => {
    const fixedDetails = Helper.getLoginDetails();
    const email = process.env.APP_EMAIL || fixedDetails.email;
    const password = process.env.APP_PASSWORD || fixedDetails.password;

    let loginPage!: import("../../pages/LoginPage").LoginPage;

    await test.step("1) Navigate to the login page", async () => {
        loginPage = await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step("2) Submit valid credentials", async () => {
        const myAccountPage = await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log("✅ Valid customer login and My Account navigation completed successfully!");
});
