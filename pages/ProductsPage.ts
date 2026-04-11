import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addProductToCart(productName: string) {
    const productAction = this.page.locator(`//div[text()="${productName}"]/ancestor::div[@class="inventory_item"]//button`);
    await productAction.click();
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}