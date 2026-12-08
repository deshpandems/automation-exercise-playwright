export class HomePage {
  constructor(page) {
    this.page = page;
    this.logo = page.getByRole('img', { name: 'Website for automation practice' });
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
  }

  async goto() {
    await this.page.goto('http://automationexercise.com');
  }

  loggedInAs(name) {
    return this.page.getByText(`Logged in as ${name}`);
  }
}