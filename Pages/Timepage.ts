import {Locator, Page} from '@playwright/test';

export class timepage{

    readonly page: Page;
    readonly time: Locator
    readonly timeempname: Locator;
    readonly viewbutton: Locator;
    readonly timesheetperiod: Locator;

    constructor(page: Page){

        this.page = page;
        this.time = page.locator('//span[text()="Time"]');
        this.timeempname = page.locator('.oxd-autocomplete-text-input--active input');
        this.viewbutton = page.locator('//button[@type="submit"]')
        this.timesheetperiod = page.locator('.orangehrm-timeperiod-title')
    }

    async empsearch(empname:string){

        await this.time.click()
        await this.timeempname.fill(empname);
        await this.page.getByRole('option', { name: empname }).first().click();
        await this.viewbutton.click();

    }
}

