export class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.downloadInvoiceLink = page.locator('//a[contains(@href,"download_invoice")]');
    this.continueButton = page.locator('//a[@data-qa="continue-button"]');
  }

  // Clicks "Download Invoice" and returns the download once it starts
  async downloadInvoice() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadInvoiceLink.click(),
    ]);
    return download;
  }
}