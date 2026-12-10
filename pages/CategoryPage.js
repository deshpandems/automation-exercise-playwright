export class CategoryPage {
  constructor(page) {
    this.page = page;
    this.sidebar = page.locator('//div[contains(@class,"left-sidebar")]');
    this.categoryHeading = this.sidebar.getByRole('heading', { name: 'Category' });
    this.womenToggle = page.locator('//div[@id="accordian"]//a[@href="#Women"]');
    this.menToggle = page.locator('//div[@id="accordian"]//a[@href="#Men"]');
    this.pageTitle = page.locator('//div[contains(@class,"features_items")]/h2[contains(@class,"title")]');
  }

  // Opens a group ('Women' or 'Men') and clicks one of its sub-categories
  async openSubCategory(group, name) {
    const toggle = group === 'Women' ? this.womenToggle : this.menToggle;
    await toggle.click();
    const link = this.page.locator(`//div[@id="${group}"]//a[contains(text(),"${name}")]`);
    await expect_visible(link);
    await link.click();
  }
}

async function expect_visible(locator) {
  await locator.waitFor({ state: 'visible' });
}