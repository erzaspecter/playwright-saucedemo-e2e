import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const USERS = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user',
  'visual_user'
];

test.describe('SauceDemo Automation Suite', () => {
  
  // 1. LOGIN SCENARIOS (Positive & Negative)
  for (const user of USERS) {
    test(`Login test for: ${user}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(user, 'secret_sauce');

      if (user === 'locked_out_user') {
        const error = await loginPage.getErrorMessage();
        expect(error).toContain('Sorry, this user has been locked out.');
      } else {
        await loginPage.validateLoginSuccess();
      }
    });
  }

  // 2. CHECKOUT FLOW (Untuk standard_user)
  test('Complete Checkout Flow - standard_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Product
    const productName = 'Sauce Labs Backpack';
    await page.locator(`//div[text()="${productName}"]/ancestor::div[@class="inventory_item"]//button`).click();
    
    // Go to Cart
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.inventory_item_name')).toHaveText(productName);
    await expect(page.locator('.cart_quantity')).toHaveText('1');

    // Checkout
    await page.locator('[data-test="checkout"]').click();
    
    // Fill Info (Random Data)
    await page.locator('[data-test="firstName"]').fill('Erza');
    await page.locator('[data-test="lastName"]').fill('Akbar');
    await page.locator('[data-test="postalCode"]').fill('14230');
    await page.locator('[data-test="continue"]').click();

    // Finish
    await page.locator('[data-test="finish"]').click();

    // Verify
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    
    // Back Home
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory.html/);
  });
});