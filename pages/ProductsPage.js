import { expect } from '@playwright/test';

export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'All Products' });
    this.searchedHeading = page.getByText('Searched Products');
    this.searchInput = page.locator('//input[@id="search_product"]');
    this.searchButton = page.locator('//button[@id="submit_search"]');
    this.productCards = page.locator('//div[contains(@class,"features_items")]//div[contains(@class,"product-image-wrapper")]');
    this.productNames = page.locator('//div[contains(@class,"features_items")]//div[contains(@class,"productinfo")]/p');
    this.firstViewProduct = page.locator('(//div[contains(@class,"features_items")]//a[contains(text(),"View Product")])[1]');
    // popup shown after "Add to cart"
    this.continueShoppingButton = page.locator('//div[@id="cartModal"]//button[contains(@class,"close-modal")]');
    this.viewCartLink = page.locator('//div[@id="cartModal"]//a[@href="/view_cart"]');
  }

  async openFirstProduct() {
    await this.firstViewProduct.scrollIntoViewIfNeeded();
    await this.firstViewProduct.click();
  }

  // The site's script can attach late, so retry the click until the search really happens
  async search(term) {
    await expect(async () => {
      await this.searchInput.fill(term);
      await this.searchButton.click();
      await this.page.waitForURL(/search=/, { timeout: 5000 });
    }).toPass({ timeout: 30000 });
  }

  // Reads the name and price shown on a product card (index starts at 0)
  async getProduct(index) {
    const card = this.productCards.nth(index);
    const name = (await card.locator('xpath=.//div[contains(@class,"productinfo")]/p').textContent()).trim();
    const price = (await card.locator('xpath=.//div[contains(@class,"productinfo")]/h2').textContent()).trim();
    return { name, price };
  }

  // Hover over a product card, click "Add to cart", and retry until the popup appears
  async addToCart(index) {
    const card = this.productCards.nth(index);
    await card.scrollIntoViewIfNeeded();
    await expect(async () => {
      await card.hover();
      await card.locator('xpath=.//div[contains(@class,"product-overlay")]//a[contains(@class,"add-to-cart")]').click();
      await expect(this.continueShoppingButton).toBeVisible({ timeout: 5000 });
    }).toPass({ timeout: 30000 });
  }
}