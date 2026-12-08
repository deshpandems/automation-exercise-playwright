export class AccountStatusPage {
  constructor(page) {
    this.created = page.locator('//*[@data-qa="account-created"]');
    this.deleted = page.locator('//*[@data-qa="account-deleted"]');
    this.continueButton = page.locator('//*[@data-qa="continue-button"]');
  }
}