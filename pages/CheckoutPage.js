export class CheckoutPage {
  constructor(page) {
    this.page = page;
    // on the cart page
    this.proceedToCheckoutButton = page.locator('//a[contains(@class,"check_out")]');
    this.registerLoginLink = page.locator('//div[@id="checkoutModal"]//a[@href="/login"]');
    // on the checkout page
    this.deliveryAddress = page.locator('//ul[@id="address_delivery"]');
    this.billingAddress = page.locator('//ul[@id="address_invoice"]');
    this.orderReview = page.locator('//div[@id="cart_info"]');
    this.commentBox = page.locator('//textarea[@name="message"]');
    this.placeOrderButton = page.locator('//a[@href="/payment"]');
  }

  async placeOrder(comment) {
    await this.commentBox.fill(comment);
    await this.placeOrderButton.click();
  }
}