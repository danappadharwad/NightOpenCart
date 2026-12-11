import { Locator, Page } from "@playwright/test";
import { MyAccountPage } from "./MyAccountPage";

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole("heading", { name: "Returning Customer", exact: true });
        this.emailInput = page.locator("#input-email");
        this.passwordInput = page.locator("#input-password");
        this.loginButton = page.locator('input[type="submit"]');
    }

    /**
     * Verifies that the login page is displayed
     * @returns Promise<boolean>
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: "visible" });
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in with the supplied credentials
     * @param email - Customer email
     * @param password - Customer password
     * @returns Promise<MyAccountPage>
     */
    async login(email: string, password: string): Promise<MyAccountPage> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/route=account\/account/);
        return new MyAccountPage(this.page);
    }
}
