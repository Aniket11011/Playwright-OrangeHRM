import {test as setup, expect} from '@playwright/test';
import {loginpage} from '../Pages/loginpage';

const loginpath = 'playwright/.auth/user.json';

setup('Authenticate', async ({page})=>{

    const login = new loginpage(page);
    await page.goto('/web/index.php/auth/login');
    await expect(login.username).toBeVisible();
    await login.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    await page.waitForURL('**/dashboard/**');
    await page.context().storageState({path: loginpath});

})
