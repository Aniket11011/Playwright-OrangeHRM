import {Page, Locator } from '@playwright/test';

export class myinfopage{

    readonly page: Page;
    
    readonly myinfobutton:Locator;
    readonly firstname: Locator;
    readonly middlename: Locator;
    readonly lastname: Locator;
    readonly empid: Locator; // //label[normalize-space()='Employee Id']/parent::div/following-sibling::div
    readonly otherid: Locator; // //label[normalize-space()='Other Id']/parent::div/following-sibling::div
    readonly savebutton: Locator; // //div[@class='orangehrm-horizontal-padding orangehrm-vertical-padding']//button[@type='submit'][normalize-space()='Save']

    constructor(page:Page){
        this.page = page;

        this.myinfobutton = page.locator("//span[normalize-space()='My Info']");
        this.firstname = page.locator('.orangehrm-firstname');
        this.middlename = page.locator('.orangehrm-middlename');
        this.lastname = page.locator('.orangehrm-lastname');
        this.empid = page.locator('//label[normalize-space()="Employee Id"]/parent::div/following-sibling::div//input');
        this.otherid = page.locator('//label[normalize-space()="Other Id"]/parent::div/following-sibling::div//input');
        this.savebutton = page.locator('//div[@class="orangehrm-horizontal-padding orangehrm-vertical-padding"]//button[@type="submit"][normalize-space()="Save"]');

    }

    async myinfo(firstname:string, middlename:string, lastname:string, empid:string, otherid:string){

        await this.myinfobutton.click();
        await this.firstname.fill(firstname);
        await this.middlename.fill(middlename);
        await this.lastname.fill(lastname);
        await this.empid.fill(empid);
        await this.otherid.fill(otherid);
        await this.savebutton.click();

    }

}