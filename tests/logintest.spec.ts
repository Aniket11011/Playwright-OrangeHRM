import { test, expect } from '@playwright/test';
import { loginpage } from '../Pages/loginpage.spec';
import { adminpage } from '../Pages/adminpage.spec';
import logindata from '../testdata/logindata.json';

test('Login Test', async ({ page }) => {

    const login = new loginpage(page);
    const admin = new adminpage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await login.login(logindata.username, logindata.password);

    await admin.searchUser(logindata.username, logindata.empname);

    console.log('Admin Test Passed');

    console.log('Login Test Passed');

    console.log('Test Passed');
   

    console.log('New Test Passed');

    console.log('Login Test Passed');
});
