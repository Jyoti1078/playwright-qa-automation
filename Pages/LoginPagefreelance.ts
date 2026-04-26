import { Page } from '@playwright/test';

export class LoginPagefreelance {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://automationexercise.com/login');
  }

  async signup(name: string, email: string) {
    await this.page.locator('input[data-qa="signup-name"]').fill(name);
    await this.page.locator('input[data-qa="signup-email"]').fill(email);
    await this.page.getByRole('button', { name: 'Signup' }).click();
  }
}