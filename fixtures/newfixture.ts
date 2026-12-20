import {test as base, expect, Page} from '@playwright/test';
import { adminpage } from '../Pages/adminpage.spec';
import { myinfopage } from '../Pages/Myinfo.spec';
import { loginpage } from '../Pages/loginpage.spec';
import logindata from '../testdata/logindata.json';

type Myfixture = {

    loggedInpage: Page;
    admins: adminpage;
    myinfos: myinfopage;

}

export const test = base.extend<Myfixture>({

    loggedInpage: async({page},use)=>{

        const logins = new loginpage(page);
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await logins.login(logindata.username, logindata.password);
        await use(page);
    },

    admins:async ({loggedInpage},use)=>{
        const admins = new adminpage(loggedInpage);
        await use(admins);
    },

    myinfos: async({loggedInpage},use)=>{

        const myinfos = new myinfopage(loggedInpage);
        await use(myinfos);
    }



})


export { expect };
