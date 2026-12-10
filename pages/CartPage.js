export class CartPage {
  constructor(page) {
    this.page = page;
    this.rows = page.locator('//tr[starts-with(@id,"product-")]');
    this.emptyMessage = page.getByText('Cart is empty!');
  }

  // Returns the details shown in cart row number `index` (starts at 0)
  async getRow(index) {
    const row = this.rows.nth(index);
    return {
      name: (await row.locator('xpath=.//td[@class="cart_description"]//a').textContent()).trim(),
      price: (await row.locator('xpath=.//td[@class="cart_price"]/p').textContent()).trim(),
      quantity: (await row.locator('xpath=.//td[@class="cart_quantity"]/button').textContent()).trim(),
      total: (await row.locator('xpath=.//td[@class="cart_total"]/p').textContent()).trim(),
    };
  }

  // Clicks the X button on cart row number `index`
  async removeRow(index) {
    await this.rows.nth(index).locator('xpath=.//a[contains(@class,"cart_quantity_delete")]').click();
  }
}