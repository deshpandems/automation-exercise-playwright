import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';

test('contact us form can be submitted with a file', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const contact = new ContactUsPage(page);

  await home.goto();                                                     // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await expect(page).toHaveTitle(/Automation Exercise/);
  await home.contactUsLink.click();                                      // step 4
  await expect(contact.heading).toBeVisible();                           // step 5

  await contact.fillForm({                                               // steps 6-7
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    subject: 'Test subject',
    message: 'This is a test message.',
  }, 'test-data/upload.txt');

  await contact.submit();                                                // steps 8-9
  //await expect(contact.successMessage).toBeVisible({ timeout: 15000 }); // step 10
  expect(contact.dialogMessage).toBe('Press OK to proceed!');

  await contact.homeButton.click();                                      // step 11
  await expect(page).toHaveURL('https://automationexercise.com/');
  await expect(home.logo).toBeVisible();
});