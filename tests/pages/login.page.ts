import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async open() {
    await this.page.goto('/');
    await expect(this.loginButton).toBeVisible();
  }

  async login(username = process.env.E2E_USERNAME || 'standard_user',
              password = process.env.E2E_PASSWORD || 'secret_sauce') {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}