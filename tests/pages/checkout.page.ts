import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly confirmation: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.confirmation = page.getByText('Thank you for your order!');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async fillCustomerDetails() {
    await this.firstName.fill('Test');
    await this.lastName.fill('Customer');
    await this.postalCode.fill('560001');
  }

  async expectOrderConfirmation() {
    await expect(this.confirmation).toBeVisible();
  }
}