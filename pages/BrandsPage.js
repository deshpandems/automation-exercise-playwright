export class BrandsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Brands' });
    this.pageTitle = page.locator('//div[contains(@class,"features_items")]/h2[contains(@class,"title")]');
    this.productCards = page.locator('//div[contains(@class,"features_items")]//div[contains(@class,"product-image-wrapper")]');
  }

  brandLink(name) {
    return this.page.locator(`//div[contains(@class,"brands_products")]//a[@href="/brand_products/${name}"]`);
  }

  async openBrand(name) {
    await this.brandLink(name).click();
  }
}