import { Locator, Page } from "@playwright/test";
import { RegisterPage } from "./RegisterPage";
import { LoginPage } from "./LoginPage";

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountMenu = page.locator("#top-links li.dropdown");
        this.registerLink = page.getByRole("link", { name: "Register", exact: true });
        this.loginLink = page.getByRole("link", { name: "Login", exact: true });
    }

    /**
     * Opens the My Account menu
     * @returns Promise<void>
     */
    async openMyAccountMenu(): Promise<void> {
        await this.myAccountMenu.click();
    }

    /**
     * Opens the registration page
     * @returns Promise<RegisterPage>
     */
    async clickRegister(): Promise<RegisterPage> {
        await this.openMyAccountMenu();
        await this.registerLink.click();
        await this.page.waitForURL(/route=account\/register/);
        return new RegisterPage(this.page);
    }

    /**
     * Opens the login page
     * @returns Promise<LoginPage>
     */
    async clickLogin(): Promise<LoginPage> {
        await this.openMyAccountMenu();
        await this.loginLink.click();
        await this.page.waitForURL(/route=account\/login/);
        return new LoginPage(this.page);
    }
}
