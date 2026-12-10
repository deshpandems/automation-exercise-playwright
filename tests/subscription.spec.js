import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FooterPage } from '../pages/FooterPage';

test('user can subscribe from the home page footer', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const footer = new FooterPage(page);

  await home.goto();                                               // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await footer.scrollToFooter();                                   // step 4
  await expect(footer.heading).toBeVisible();                      // step 5
  await footer.subscribe(`test${Date.now()}@example.com`);         // step 6
  await expect(footer.successMessage).toBeVisible();               // step 7
  await expect(footer.successMessage).toContainText('You have been successfully subscribed!');
});