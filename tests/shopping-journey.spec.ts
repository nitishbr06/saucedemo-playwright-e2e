import { test, expect } from './fixtures/test-fixtures';

test.describe('Shopping and checkout journey', () => {
  test('@smoke @regression completes a purchase from product listing to confirmation',
    async ({ loginPage, inventoryPage, cartPage, checkoutPage, page }) => {
      await loginPage.open();
      await loginPage.login();
      await inventoryPage.expectLoaded();

      await inventoryPage.addProduct('Sauce Labs Backpack');
      await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
      await inventoryPage.openCart();

      await cartPage.expectProduct('Sauce Labs Backpack');
      await cartPage.checkout();

      await expect(page).toHaveURL(/checkout-step-one/);
      await checkoutPage.fillCustomerDetails();
      await checkoutPage.continueButton.click();

      await expect(page).toHaveURL(/checkout-step-two/);
      await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
      await checkoutPage.finishButton.click();

      await expect(page).toHaveURL(/checkout-complete/);
      await checkoutPage.expectOrderConfirmation();
    });

  test('@regression validates required checkout information',
    async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
      await loginPage.open();
      await loginPage.login();
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.continueButton.click();
      await expect(checkoutPage.errorMessage).toContainText('First Name is required');
    });

  test('@regression sorts products by price low to high',
    async ({ loginPage, inventoryPage, page }) => {
      await loginPage.open();
      await loginPage.login();
      await inventoryPage.sortSelect.selectOption('lohi');
      const prices = await page.locator('.inventory_item_price').allTextContents();
      const values = prices.map(value => Number(value.replace('$', '')));
      expect(values).toEqual([...values].sort((a, b) => a - b));
    });

  test('@regression removes a product from the cart',
    async ({ loginPage, inventoryPage, page }) => {
      await loginPage.open();
      await loginPage.login();
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await page.getByRole('button', { name: 'Remove' }).click();
      await expect(page.locator('.cart_item')).toHaveCount(0);
      await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    });
});