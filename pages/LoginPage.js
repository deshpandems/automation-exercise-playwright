export class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByText('Login to your account');
    this.emailInput = page.locator('//input[@data-qa="login-email"]');
    this.passwordInput = page.locator('//input[@data-qa="login-password"]');
    this.loginButton = page.locator('//button[@data-qa="login-button"]');
    this.errorMessage = page.getByText('Your email or password is incorrect!');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}