export class ScrollPage {
  constructor(page) {
    this.page = page;
    // the arrow at the bottom right; the page's own link points to "#top"
    this.scrollUpArrow = page.locator('//a[@id="scrollUp"]');
    this.heroText = page
      .getByText('Full-Fledged practice website for Automation Engineers')
      .filter({ visible: true })
      .first();
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollPosition() {
    return this.page.evaluate(() => window.scrollY);
  }
}