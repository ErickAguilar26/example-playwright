import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly user: Locator;
    readonly pass: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.user = page.locator('#user-name');
        this.pass = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async goto() {
        await this.page.goto("/");
    }

    async login(user: string, pass: string) {
        await this.user.fill(user);
        await this.pass.fill(pass);
        await this.loginButton.click();
    }

    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }

    async isErrorMessageVisible(): Promise<boolean> {
        return await this.errorMessage.isVisible();
    }
}