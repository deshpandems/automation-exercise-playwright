export class TestCasesPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Test Cases' }).first();
  }
}