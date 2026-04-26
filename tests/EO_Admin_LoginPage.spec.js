
import {test,expect} from '@playwright/test';
test('login page',async ({page})=>{

// By manual
/*
    await page.goto('https://admin.hostexam.net/account?returnUrl=%2Fclient%2Flist');
    await page.fill("input[formcontrolname='email']",'jyoti1078@examonline.in');
    await page.fill("input[formcontrolname='password']",'Dbs@1078');
    await page.click("//span[text()=' Sign me In ']");
    */

//By codeGen
/*
  await page.goto('https://qa-admin.hostexam.net/account?returnUrl=%2Fdashboard%2Fstatistics');
  await page.getByRole('textbox', { name: 'enter your user ID' }).click();
  await page.getByRole('textbox', { name: 'enter your user ID' }).fill('jyoti1078@examonline.in');
  await page.getByRole('textbox', { name: 'enter your user ID' }).press('Tab');
  await page.getByRole('textbox', { name: 'enter your password' }).fill('Dbs@1078');
  await page.getByRole('button', { name: 'Sign me In' }).click();
*/



})