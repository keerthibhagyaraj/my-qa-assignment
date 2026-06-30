import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
     readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByTestId('login-button');
        this.errorMessage = page.getByTestId('error');
        
    }

    async navigate() {
        await this.page.goto('/');
        await expect(this.username).toBeVisible();
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
    async verifyLockedOutUserError() {
        await expect(this.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
        await expect(this.page).toHaveURL('/');
    }
}