import {test as base, expect, Page} from '@playwright/test';
import { adminpage } from '../Pages/adminpage.spec';
import { myinfopage } from '../Pages/Myinfo.spec';
import { loginpage } from '../Pages/loginpage.spec';

type Myfixture = {

    loggedInpage: Page;
    admins: adminpage;
    myinfos: myinfopage;

}

export const test = base.extend<Myfixture>({

    loggedInpage: async({page},use)=>{

        const logins = new loginpage(page);
        await page.goto('/web/index.php/auth/login');
        await logins.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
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
