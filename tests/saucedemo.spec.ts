import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { getRandomString, getRandomInt } from '../utils/dataGenerator';

const USERS = ['standard_user', 'locked_out_user', 'problem_user', 'performance_glitch_user', 'error_user', 'visual_user'];

test.describe('SauceDemo POM Automation Suite', () => {
  
  // Test 1: Multi-User Login Validation
  for (const user of USERS) {
    test(`Login scenario for: ${user}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(user, 'secret_sauce');

      if (user === 'locked_out_user') {
        expect(await loginPage.getErrorMessage()).toContain('Sorry, this user has been locked out.');
      } else {
        await loginPage.validateLoginSuccess();
        expect(page.url()).toContain('/inventory.html');
      }
    });
  }

  // Test 2: Full Checkout Flow with Random Data
  test('End to End Checkout Flow - standard_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    const productName = 'Sauce Labs Backpack';

    // Steps
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    
    await productsPage.addProductToCart(productName);
    await productsPage.goToCart();

    // Validasi Cart
    await expect(page.locator('.inventory_item_name')).toHaveText(productName);
    await expect(page.locator('.cart_quantity')).toHaveText('1');

    await page.locator('[data-test="checkout"]').click();

    // Menggunakan data random
    await checkoutPage.fillInformation(
      getRandomString(7), 
      getRandomString(7), 
      getRandomInt(10000, 99999).toString()
    );

    await checkoutPage.finishCheckout();
    await checkoutPage.validateSuccessMessage();

    // Back Home validation
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory.html/);
  });
});