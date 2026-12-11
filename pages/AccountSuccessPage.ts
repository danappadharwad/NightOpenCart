import { Locator, Page } from "@playwright/test";
import { MyAccountPage } from "./MyAccountPage";

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly successHeading: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.successHeading = page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true });
        this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
    }

    /**
     * Verifies that account creation succeeded
     * @returns Promise<boolean>
     */
    async isAccountCreated(): Promise<boolean> {
        try {
            await this.successHeading.waitFor({ state: "visible" });
            return await this.successHeading.isVisible();
        } catch (error) {
            console.log(`Error checking account success page: ${error}`);
            return false;
        }
    }

    /**
     * Continues to the My Account page
     * @returns Promise<MyAccountPage>
     */
    async clickContinue(): Promise<MyAccountPage> {
        await this.continueLink.click();
        await this.page.waitForURL(/route=account\/account/);
        return new MyAccountPage(this.page);
    }
}
