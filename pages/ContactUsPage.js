export class ContactUsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Get In Touch' });
    this.nameInput = page.locator('//input[@data-qa="name"]');
    this.emailInput = page.locator('//input[@data-qa="email"]');
    this.subjectInput = page.locator('//input[@data-qa="subject"]');
    this.messageInput = page.locator('//textarea[@data-qa="message"]');
    this.fileInput = page.locator('//input[@name="upload_file"]');
    this.submitButton = page.locator('//input[@data-qa="submit-button"]');
    this.successMessage = page.getByText('Success! Your details have been submitted successfully.');
    this.homeButton = page.locator('//a[contains(@class,"btn-success")]');
    this.adCloseButton = page.locator('#dismiss-button, [aria-label="Close ad"]');
    this.dialogMessage = '';
  }

  async fillForm({ name, email, subject, message }, filePath) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
    await this.fileInput.setInputFiles(filePath);
  }

  async closeAdIfPresent() {
    if (await this.adCloseButton.first().isVisible()) {
      await this.adCloseButton.first().click();
    }
  }

  async submit() {
    // Accept the alert when it appears and remember its text
    this.page.once('dialog', async dialog => {
      this.dialogMessage = dialog.message();
      await dialog.accept();
    });
    await this.closeAdIfPresent();
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }
}