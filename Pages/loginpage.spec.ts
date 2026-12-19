import { Page, Locator } from '@playwright/test';

export class loginpage {

    readonly page: Page;

    readonly username: Locator;
    readonly password: Locator;
    readonly loginbutton: Locator;

    constructor(page:Page){

        this.page = page;
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[type="password"]');
        this.loginbutton = page.locator('button[type="submit"]');

    }

   async login(username:string, password:string){

    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginbutton.click();   
   }

  
}
