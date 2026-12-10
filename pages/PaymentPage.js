export class PaymentPage {
  constructor(page) {
    this.page = page;
    this.nameOnCard = page.locator('//input[@data-qa="name-on-card"]');
    this.cardNumber = page.locator('//input[@data-qa="card-number"]');
    this.cvc = page.locator('//input[@data-qa="cvc"]');
    this.expiryMonth = page.locator('//input[@data-qa="expiry-month"]');
    this.expiryYear = page.locator('//input[@data-qa="expiry-year"]');
    this.payButton = page.locator('//button[@data-qa="pay-button"]');
    // the site flashes the first message, then moves to a confirmation page with the second
    this.successMessage = page.getByText(
      /Your order has been placed successfully!|Congratulations! Your order has been confirmed!/
    );
  }

  async pay(card) {
    await this.nameOnCard.fill(card.nameOnCard);
    await this.cardNumber.fill(card.cardNumber);
    await this.cvc.fill(card.cvc);
    await this.expiryMonth.fill(card.expiryMonth);
    await this.expiryYear.fill(card.expiryYear);
    await this.payButton.click();
  }
}