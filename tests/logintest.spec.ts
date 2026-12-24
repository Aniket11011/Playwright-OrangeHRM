import { test, expect } from '../fixtures/newfixture';
import logindata from '../testdata/logindata.json';
import empdata from '../testdata/empdata.json';

test('Login Test', async ({ admins, myinfos }) => {

    await admins.searchUser(process.env.APP_USERNAME!, logindata.empname);
    await expect(admins.title).toHaveText('System Users');

    await myinfos.myinfo(empdata.firstname, empdata.middlename, empdata.lastname, empdata.empid, empdata.otherid);

    console.log('New Test Passed');
    console.log('Login Test Passed');
    console.log('Login Test Passed');
});

test('Time Test', async({timepages})=>{

    await timepages.empsearch(process.env.empname!)
    // await expect(timepages.timesheetperiod).toHaveText('Timesheet Period')



})


