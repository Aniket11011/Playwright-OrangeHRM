import {test as base, expect} from '@playwright/test';
import { adminpage } from '../Pages/adminpage';
import { myinfopage } from '../Pages/Myinfo';
import { timepage } from '../Pages/Timepage';

type Myfixture = {

    admins: adminpage;
    myinfos: myinfopage;
    timepages:timepage;

}

export const test = base.extend<Myfixture>({

    // Session is already logged in via storageState (see tests/auth.setup.ts),
    // so open the app's landing page before each test.
    page: async ({page}, use)=>{
        await page.goto('/web/index.php/dashboard/index');
        // Fail fast with a clear message if the saved session is missing or expired
        await expect(page, 'Not logged in: run the "setup" project first (tests/auth.setup.ts)').toHaveURL(/dashboard/);
        await use(page);
    },

    admins:async ({page},use)=>{
        const admins = new adminpage(page);
        await use(admins);
    },

    myinfos: async({page},use)=>{

        const myinfos = new myinfopage(page);
        await use(myinfos);
    },

    timepages: async({page}, use)=>{

        const tmppage = new timepage(page)
        await use(tmppage)

    }

})


export { expect };
