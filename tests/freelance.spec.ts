/*
import {test, expect} from '@playwright/test';
test('Sign up flow', async ({page}) => {
const email = `jyoti${Date.now()}@mailinator.com`;
await page.goto('https://automationexercise.com/login');
await page.getByPlaceholder('Name').fill('jyoti');
await page.locator('input[data-qa="signup-email"]').fill(email);
await page.getByRole('button',{name:'Signup'}).click();
await expect(page).toHaveURL(/signup/);
});
*/

import { test, expect } from '@playwright/test';
import { LoginPagefreelance } from '../Pages/LoginPagefreelance';

test('Sign up flow', async ({ page }) => {
  const loginPage = new LoginPagefreelance(page);
  const email = `jyoti${Date.now()}@mailinator.com`;

  await loginPage.navigate();
  await loginPage.signup('jyoti', email);

  await expect(page).toHaveURL(/signup/);
});