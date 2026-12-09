const { test, expect } = require('@playwright/test');

test('Contact Us form', async ({ page }) => {
  // Block ad requests (the full-screen "google_vignette" ad comes from these)
  await page.route(/googlesyndication|doubleclick|adservice|googleads/, (route) => route.abort());

  // 1-2. Launch browser (handled by Playwright) and navigate to the site
  await page.goto('http://automationexercise.com');

  // 3. Verify home page is visible
  await expect(page).toHaveTitle(/Automation Exercise/);
  await expect(page.locator('#slider')).toBeVisible();

  // 4. Click 'Contact Us'
  await page.getByRole('link', { name: 'Contact us' }).click();
  await page.waitForTimeout(1000);

  // 5. Verify 'GET IN TOUCH' is visible
  await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();

  // 6. Enter name, email, subject and message
  await page.locator('[data-qa="name"]').fill('Test User');
  await page.locator('[data-qa="email"]').fill('testuser@example.com');
  await page.locator('[data-qa="subject"]').fill('Test Subject');
  await page.locator('[data-qa="message"]').fill('This is a test message.');

  // 7. Upload file (created in memory, no local file needed)
  await page.locator('input[name="upload_file"]').setInputFiles({
    name: 'sample.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Sample file for upload test'),
  });

  // 8-9. Accept the alert as soon as it appears, then click Submit
  page.once('dialog', async (dialog) => {
    console.log('DIALOG MESSAGE:', dialog.message());
    await dialog.accept();
  });
  await page.locator('[data-qa="submit-button"]').click();
  await page.waitForTimeout(1000);

  // 10. Verify success message (if/else)
  const successMsg = page
    .locator('div.status.alert.alert-success')
    .filter({ hasText: 'Success!' });

  const isVisible = await successMsg
    .waitFor({ state: 'visible', timeout: 10000 })
    .then(() => true)
    .catch(() => false);

  if (isVisible) {
    await expect(successMsg).toHaveText(
      'Success! Your details have been submitted successfully.'
    );
  } else {
    console.log('URL AFTER SUBMIT:', page.url());
    await page.screenshot({ path: 'after-submit-failed.png', fullPage: true });
    throw new Error('Success message not shown: the form was not submitted.');
  }

  // 11. Click 'Home' and verify landing on the home page
  await page.locator('#form-section a.btn-success').click();
  await page.waitForTimeout(1000);

  // Fallback: if the full-screen ad still intercepted the navigation, go home directly
  if (page.url().includes('google_vignette')) {
    console.log('Ad interstitial intercepted the Home click; navigating to home directly.');
    await page.goto('http://automationexercise.com');
  }

  await expect(page.locator('#slider')).toBeVisible();
});