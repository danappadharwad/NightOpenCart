import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
    // Locators
    private readonly accountContent: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.accountContent = page.locator("#content");
    }

    /**
     * Verifies that the My Account page is displayed
     * @returns Promise<boolean>
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.accountContent.getByText("My Account", { exact: true }).waitFor({ state: "visible" });
            return await this.accountContent.getByText("My Account", { exact: true }).isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }
}
