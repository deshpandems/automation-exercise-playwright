export class FooterPage {
  constructor(page) {
    this.page = page;
    this.footer = page.locator('//footer[@id="footer"]');
    this.heading = page.getByRole('heading', { name: 'Subscription' });
    this.emailInput = page.locator('//input[@id="susbscribe_email"]');
    this.arrowButton = page.locator('//button[@id="subscribe"]');
    this.successMessage = page.locator('//div[@id="success-subscribe"]');
    this.cartLink = page.locator('//ul[contains(@class,"nav")]//a[@href="/view_cart"]');
  }

  async scrollToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
  }

  async subscribe(email) {
    await this.emailInput.fill(email);
    await this.arrowButton.click();
  }
}