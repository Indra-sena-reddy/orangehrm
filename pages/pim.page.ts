import { Page, expect } from '@playwright/test';

export class PimPage {
    constructor(private page: Page) { }

    async goToAddEmployee() {
        await this.page.locator('a.oxd-topbar-body-nav-tab-item').nth(1).click();
       // await expect(this.page.locator('h6').nth(1)).toContainText('Add Employee');
    }

    async goToEmployeeList() {
        await this.page.locator("a.oxd-topbar-body-nav-tab-item").first().click();
    }
}
