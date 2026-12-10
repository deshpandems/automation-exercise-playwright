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

    // review form
    this.writeReviewHeading = page.getByText('Write Your Review');
    this.reviewName = page.locator('//input[@id="name"]');
    this.reviewEmail = page.locator('//input[@id="email"]');
    this.reviewText = page.locator('//textarea[@id="review"]');
    this.reviewSubmit = page.locator('//button[@id="button-review"]');
    this.reviewSuccess = page.getByText('Thank you for your review.');
  }

  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }

  async submitReview({ name, email, review }) {
    await this.reviewName.fill(name);
    await this.reviewEmail.fill(email);
    await this.reviewText.fill(review);
    await this.reviewSubmit.click();
  }
}