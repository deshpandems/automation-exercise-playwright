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
  }

  async openFirstProduct() {
    await this.firstViewProduct.scrollIntoViewIfNeeded();
    await this.firstViewProduct.click();
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.scrollIntoViewIfNeeded();
    try {
      await this.searchButton.click({ timeout: 5000 });
    } catch {
      // an ad may be covering the button, so trigger the click directly
      await this.searchButton.dispatchEvent('click');
    }
    await this.page.waitForURL(/search=/);
  }
}