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
  }

  async goto() {
    await this.page.goto('http://automationexercise.com', { waitUntil: 'domcontentloaded' });
  }

  loggedInAs(name) {
    return this.page.getByText(`Logged in as ${name}`);
  }
}