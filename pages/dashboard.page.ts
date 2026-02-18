import { Page } from '@playwright/test';

export class DashboardPage {
    constructor(private page: Page) { }

    async goToPIM() {
        await this.page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    }
}
