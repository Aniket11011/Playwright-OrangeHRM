import { Page, Locator, expect } from '@playwright/test';

export class adminpage {

    readonly page: Page;

    readonly adminbutton: Locator;
    readonly systemusername: Locator;
    readonly userrole: Locator;
    readonly EMPname: Locator;
    readonly status: Locator;
    readonly searchbutton: Locator;
    readonly title: Locator;

    constructor(page: Page) {

        this.page = page;
        this.adminbutton = page.locator('//span[normalize-space()="Admin"]');
        this.systemusername = page.locator('//label[normalize-space()="Username"]/parent::div/following-sibling::div//input');
        this.userrole = page.locator('//label[normalize-space()="User Role"]/parent::div/following-sibling::div');
        this.EMPname = page.locator('input[placeholder="Type for hints..."]');
        this.status = page.locator('//label[normalize-space()="Status"]/parent::div/following-sibling::div');
        this.searchbutton = page.locator('.oxd-form-actions button[type="submit"]');
        const pagetitle = page.getByText('System Users', { exact: true });
        this.title = pagetitle;
    }

    // OrangeHRM dropdowns are custom divs (not <select>), so click then pick the option
    private async selectDropdown(dropdown: Locator, option: string) {
        await dropdown.click();
        await this.page.getByRole('option', { name: option, exact: true }).click();
    }

    async searchUser(username: string, empname: string) {

        await this.adminbutton.click();
        await this.systemusername.fill(username);
        await this.selectDropdown(this.userrole, 'Admin');
        await this.EMPname.fill(empname);
        await this.selectDropdown(this.status, 'Enabled');
        await this.searchbutton.click();
        await expect(this.title).toBeVisible();
        console.log(`Admin Page Title ${await this.title.textContent()} is visible`);

    }
}
