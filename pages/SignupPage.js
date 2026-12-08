export class SignupPage {
  constructor(page) {
    this.heading = page.getByText('New User Signup!');
    this.nameInput = page.locator('//input[@data-qa="signup-name"]');
    this.emailInput = page.locator('//input[@data-qa="signup-email"]');
    this.signupButton = page.locator('//button[@data-qa="signup-button"]');
  }

  async signup(name, email) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }
}