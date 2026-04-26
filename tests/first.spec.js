//const { test, expect } = require('@playwright/test');
import {test,expect } from '@playwright/test';

//const is a variable that is used  to declare a constant variable in JavaScript.
//require is a function that is used to import modules in Node.js.
//('@playwright/test') is a module that is used to import the Playwright testing library.
//Playwright is a Node.js library to automate Chromium, Firefox and WebKit with a single API.
//test is a function that is used to define a test case in Playwright.
//expect is a function that is used to define assertions in Playwright.
//Assertions are used to verify that the actual result of a test case matches the expected result.
//The code above imports the Playwright testing library and defines two variables, test and expect, that are used to create and run test cases.
//The code above is a common pattern in Playwright tests to set up the testing environment.
//test & expect are two variables that are used to create and run test cases in Playwright.
// fixture : global variable :page, browser 
test ('home page', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

   const pageTitle =await page.title();   
   console.log ('page Title', pageTitle);
   await expect(page).toHaveTitle('STORE');

   const pageURL = page.url();
   console.log ('page URL', pageURL);
   await expect(page).toHaveURL('https://www.demoblaze.com/');

   await page.close;
   
})



   //await is a keyword that is used to wait for a promise to resolve in an asy
//page is a variable that is used to represent a web page in Playwright.
   //async is a keyword that is used to define an asynchronous function in Javanchronous function in JavaScript.
   //async & await are used together to handle asynchronous operations in JavaScript. AS automation testing is fully synchronous in nature.
   //({ page }) is an object destructuring syntax that is used to extract the page property from the test context.
   //goto is a method that is used to navigate to a specific URL in Playwright.
   //title is a method that is used to get the title of the web page in Playwright.
   //console.log is a function that is used to print messages to the console in JavaScript.
   //toHaveTitle is a matcher that is used to verify that the title of the web page matches the expected title in Playwright.
   //close is a method that is used to close the web page in Playwright.