import {test,expect} from '@playwright/test';

test('Locators', async({page})=>{ 
   await page.goto('https://www.demoblaze.com/');
   
   //click on login button - PROPERTY LOCATOR
   // while using "property" locator we can directly write the property name and its value.

   //await page.locator('id=login2').click();
    await page.click('id=login2');

    //Enter user name - CSS LOCATOR
    //while using "CSS" locator,we can write the property name with # for id and . for class name.

    //await page.locator('#loginusername').fill('Jyoti1078');
    await page.fill('#loginusername','Jyoti1078');
   //await page.type('#loginusername','Jyoti1078');
   //await page.locator.fill("input[id='loginusername']",'Jyoti1078');   //Alternate way of writing CSS locator by using tag name with property name.

   //Enter password - CSS LOCATOR
   //await page.locator('#loginpassword').fill('12345');
   await page.fill('#loginpassword','12345');
   //await page.type('#loginpassword','12345');
  // await page.fill("input[id='loginpassword']",'12345');   //Alternate way of writing CSS locator by using tag name with property name.

   
   //Click on login button - CSS LOCATOR & xpath LOCATOR
   await page.locator("button[onclick='logIn()']").click();
   await page.click("button[onclick='logIn()']");
   await page.click("//button[normalize-space()='Log in']");  // example of xpath locator
   
   //verify logout button present or not after succesful log in
   const logout_button = await page.locator("button[onclick='logIn()']");
   //await page.locator('id=logout2');
   await expect(logout_button).toBeVisible();
   
   await page.close();

      
})