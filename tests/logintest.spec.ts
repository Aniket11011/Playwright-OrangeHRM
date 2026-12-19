import { test, expect } from '@playwright/test';
import { loginpage } from '../Pages/loginpage.spec';
import { adminpage } from '../Pages/adminpage.spec';
import {myinfopage} from '../Pages/Myinfo.spec';
import logindata from '../testdata/logindata.json';
import empdata from '../testdata/empdata.json';

test('Login Test', async ({ page }) => {

    const login = new loginpage(page);
    const admin = new adminpage(page);
    const myinfo = new myinfopage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await login.login(logindata.username, logindata.password);

    await admin.searchUser(logindata.username, logindata.empname);

    await myinfo.myinfo(empdata.firstname, empdata.middlename, empdata.lastname, empdata.empid, empdata.otherid);

    await page.waitForTimeout(3000);
    console.log('Admin Test Passed');

    console.log('Login Test Passed');

    console.log('Test Passed');
   

    console.log('New Test Passed');

    console.log('Login Test Passed');
});
