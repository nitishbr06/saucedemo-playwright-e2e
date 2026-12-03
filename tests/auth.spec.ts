import { test, expect } from './fixtures/test-fixtures';

test.describe('Authentication', () => {
  test('@smoke @regression allows a standard user to log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login();
    await inventoryPage.expectLoaded();
  });

  test('@regression rejects invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('@regression displays a useful error for a locked account', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('@smoke @regression logs out successfully', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.open();
    await loginPage.login();
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });
});