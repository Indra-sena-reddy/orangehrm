import { Page, expect } from '@playwright/test';

export class EmployeePage {
    constructor(private page: Page) { }

    async addEmployee(firstName: string, middleName: string, lastName: string, loginUsername: string, loginPassword: string) {
        await this.page.locator('input[name="firstName"]').fill(firstName);
        await this.page.locator('input[name="middleName"]').fill(middleName);
        await this.page.locator('input[name="lastName"]').fill(lastName);

        await this.page.locator('span.oxd-switch-input').click();
        await this.page.locator('input.oxd-input.oxd-input--active').nth(5).fill(loginUsername);
        await this.page.locator('input.oxd-input.oxd-input--active[type="password"]').first().fill(loginPassword);
        await this.page.locator('input.oxd-input.oxd-input--active[type="password"]').last().fill(loginPassword);

        await this.page.locator('button[type="submit"]').click();
    }

    async searchEmployee(firstName: string, middleName: string) {
        await this.page.locator('input[placeholder="Type for hints..."]').first().fill(firstName);
        await this.page.locator('button[type="submit"]').click();
        await this.page.locator(`text=${firstName} ${middleName}`).click();
        //await expect(this.page.locator('h6').nth(2)).toContainText('Personal Details');
    }

    async updateDetails(nationality: string, maritalStatus: string, gender: string) {
        await this.page.locator('div.oxd-select-text-input').first().click();
        await this.page.getByRole('option', { name: nationality }).click();
        //await expect(this.page.locator('div.oxd-select-text-input').first()).toHaveText(nationality);

        await this.page.locator('div.oxd-select-text-input').nth(1).click();
        await this.page.getByRole('option', { name: maritalStatus }).click();
       // await expect(this.page.locator('div.oxd-select-text-input').nth(1)).toHaveText(maritalStatus);

        if (gender === 'Male') {
            await this.page.locator('.oxd-radio-input').first().check();
        } else {
            await this.page.locator('.oxd-radio-input').last().check();
        }

        await this.page.locator('button[type="submit"]').first().click();
    }

    /*// Steps: Employee List -> Type for hints -> enter name -> Search -> wait for table -> delete -> confirm
async deleteEmployeeByName(firstName: string, middleName?: string) {
  // Open Employee List directly (no PIM navigation)
  await this.page.getByRole('link', { name: 'Employee List' }).click();

  // Type for hints...
  await this.page.locator('input[placeholder="Type for hints..."]').first().fill(firstName);

  // Search
  await this.page.locator('button[type="submit"]').click();

  // Wait until the table body is visible
  await this.page.locator('.oxd-table-body').waitFor({ state: 'visible' });

  // Build a needle similar to your searchEmployee (first + middle if provided)
  const needle = middleName ? `${firstName} ${middleName}` : firstName;

  // Find the row containing the name
  // (Using .oxd-table-card is robust for OrangeHRM grid rows)
  const row = this.page.locator(`.oxd-table-card:has-text("${needle}")`).first();
  await row.waitFor({ state: 'visible' });

  // Click the row's delete icon
  // If your DOM uses <i class="oxd-icon bi-trash"> the safest selectors are:
  // - 'button:has(i.bi-trash)' (button wrapping the icon)
  // - 'i.bi-trash'
  // - 'i.oxd-icon.bi-trash'
  await row.locator('button:has(i.bi-trash), i.bi-trash, i.oxd-icon.bi-trash').first().click();

  // Confirm delete using the danger button classes (as you requested)
  await this.page
    .locator('button.oxd-button.oxd-button--medium.oxd-button--label-danger.orangehrm-button-margin')
    .click();

  // No verification after delete (per your requirement)
}
*/
    async logout() {
        await this.page.locator('span.oxd-userdropdown-tab').click();
        await this.page.locator('a[href="/web/index.php/auth/logout"]').click();
    }
    // --------------------------------------------------------------
}
