export class AccountInfoPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByText('Enter Account Information');
  }

  field(name) {
    return this.page.locator(`//*[@data-qa="${name}"]`);
  }

  async createAccount(user) {
    await this.page.locator('//input[@id="id_gender1"]').check();
    await this.field('password').fill(user.password);
    await this.field('days').selectOption('10');
    await this.field('months').selectOption('5');
    await this.field('years').selectOption('1998');
    await this.page.locator('//input[@id="newsletter"]').check();
    await this.page.locator('//input[@id="optin"]').check();

    await this.field('first_name').fill(user.firstName);
    await this.field('last_name').fill(user.lastName);
    await this.field('company').fill(user.company);
    await this.field('address').fill(user.address);
    await this.field('address2').fill(user.address2);
    await this.field('country').selectOption(user.country);
    await this.field('state').fill(user.state);
    await this.field('city').fill(user.city);
    await this.field('zipcode').fill(user.zipcode);
    await this.field('mobile_number').fill(user.mobile);
    await this.field('create-account').click();
  }
}