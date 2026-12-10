export class RecommendedItemsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'recommended items' });
    // the carousel shows three products at a time; "active" is the visible slide
    this.firstProduct = page.locator(
      '(//div[@id="recommended-item-carousel"]//div[contains(@class,"active")]//div[contains(@class,"productinfo")])[1]'
    );
    this.firstProductName = this.firstProduct.locator('xpath=./p');
    this.firstAddToCart = this.firstProduct.locator('xpath=.//a[contains(@class,"add-to-cart")]');
    this.continueShoppingButton = page.locator('//div[@id="cartModal"]//button[contains(@class,"close-modal")]');
    this.viewCartLink = page.locator('//div[@id="cartModal"]//a[@href="/view_cart"]');
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }
}