import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) { }

    async goto() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.page.fill('input[name="username"]', username);
        await this.page.fill('input[name="password"]', password);
        await this.page.click('button[type="submit"]');
       // await expect(this.page).toHaveURL(/dashboard/);
        //await expect(this.page.locator('h6')).toContainText('Dashboard');
    }
}
