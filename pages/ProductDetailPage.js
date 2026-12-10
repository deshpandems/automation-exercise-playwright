export class ProductDetailPage {
  constructor(page) {
    this.page = page;
    const info = page.locator('//div[contains(@class,"product-information")]');
    this.name = info.locator('//h2');
    this.category = info.getByText('Category:');
    this.price = info.getByText(/Rs\. \d+/);
    this.availability = info.getByText('Availability:');
    this.condition = info.getByText('Condition:');
    this.brand = info.getByText('Brand:');
    this.quantityInput = page.locator('//input[@id="quantity"]');
    this.addToCartButton = info.locator('//button[contains(@class,"cart")]');
    this.viewCartLink = page.locator('//div[@id="cartModal"]//a[@href="/view_cart"]');
    this.cartModal = page.locator('#cartModal');
    this.viewCartLink = this.cartModal.locator('a[href="/view_cart"]');
  }

  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }
}