import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.logo = page.locator('//img[@alt="Website for automation practice"]');
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.contactUsLink = page.getByRole('link', { name: 'Contact us' });
    this.testCasesLink = page.locator('//ul[contains(@class,"nav")]//a[@href="/test_cases"]').first();
    this.productsLink = page.locator('//ul[contains(@class,"nav")]//a[@href="/products"]');
    this.cartLink = page.locator('//ul[contains(@class,"nav")]//a[@href="/view_cart"]');
    this.firstViewProduct = page.locator('(//div[contains(@class,"features_items")]//a[contains(text(),"View Product")])[1]');
    this.overloadMessage = page.getByText('This website is under heavy load');
  }

  // Opens the site, and tries again later if the site shows its "heavy load" page
  async goto() {
    await expect(async () => {
      await this.page.goto('http://automationexercise.com', { waitUntil: 'domcontentloaded' });
      await expect(this.overloadMessage).toHaveCount(0);
    }).toPass({ intervals: [5000, 10000, 20000], timeout: 90000 });
  }

  async openFirstProduct() {
    await this.firstViewProduct.scrollIntoViewIfNeeded();
    await this.firstViewProduct.click();
  }

  loggedInAs(name) {
    return this.page.getByText(`Logged in as ${name}`);
  }
}