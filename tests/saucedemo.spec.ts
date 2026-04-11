import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { getRandomString, getRandomInt } from '../utils/dataGenerator';
// Import data dari file yang baru kamu buat
import { TEST_USERS, AUTH_DATA } from '../data/user.data';

test.describe('SauceDemo POM Automation Suite', () => {
  
  // Test 1: Multi-User Login Validation
  // Menggunakan TEST_USERS dari user.data.ts
  for (const user of TEST_USERS) {
    test(`Login scenario for: ${user}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      
      await loginPage.navigate();
      // Menggunakan AUTH_DATA.password agar tidak hardcoded
      await loginPage.login(user, AUTH_DATA.password);

      if (user === 'locked_out_user') {
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain('Sorry, this user has been locked out.');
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
    // Menggunakan user pertama dari array dan password dari AUTH_DATA
    await loginPage.login(TEST_USERS[0], AUTH_DATA.password);
    
    await productsPage.addProductToCart(productName);
    await productsPage.goToCart();

    // Validasi Cart (Sesuai soal: Product appears, Qty 1, Name matches)
    await expect(page.locator('.inventory_item_name')).toHaveText(productName);
    await expect(page.locator('.cart_quantity')).toHaveText('1');

    await page.locator('[data-test="checkout"]').click();

    // Menggunakan data random dari generator
    await checkoutPage.fillInformation(
      getRandomString(7), 
      getRandomString(7), 
      getRandomInt(10000, 99999).toString()
    );

    // Verify: Checkout completed & confirmation message appears
    await checkoutPage.finishCheckout();
    await checkoutPage.validateSuccessMessage();

    // Verify: Return to product page via Back Home
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory.html/);
  });
});