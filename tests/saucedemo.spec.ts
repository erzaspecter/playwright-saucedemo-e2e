import { test, expect } from '@playwright/test';

test.describe('SauceDemo E2E Tests', () => {

  test('User should be able to complete a standard checkout flow', async ({ page }) => {
    // 1. Navigate to the website
    await page.goto('https://www.saucedemo.com/');

    // 2. Login process
    // Menggunakan data-test agar script tidak mudah patah jika UI berubah
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    // 3. Validation: Pastikan berhasil masuk ke halaman produk
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // 4. Add "Sauce Labs Backpack" to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // 5. Open Shopping Cart
    await page.click('.shopping_cart_link');
    
    // Validation: Cek apakah barangnya benar ada di keranjang
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.cart_quantity')).toHaveText('1');

    // 6. Checkout Process
    await page.click('[data-test="checkout"]');
    
    // Information Entry
    await page.fill('[data-test="firstName"]', 'Erza');
    await page.fill('[data-test="lastName"]', 'Akbar');
    await page.fill('[data-test="postalCode"]', '14230');
    await page.click('[data-test="continue"]');
    
    // 7. Overview & Finish
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    await page.click('[data-test="finish"]');
    
    // 8. Final Assertion: Success Message
    const successMessage = page.locator('.complete-header');
    await expect(successMessage).toHaveText('Thank you for your order!');
    
    // Back to products
    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL(/inventory.html/);
  });

});