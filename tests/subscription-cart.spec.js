import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FooterPage } from '../pages/FooterPage';

test('user can subscribe from the cart page footer', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const footer = new FooterPage(page);

  await home.goto();                                               // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.cartLink.click();                                     // step 4
  await expect(page).toHaveURL(/\/view_cart/);

  await footer.scrollToFooter();                                   // step 5
  await expect(footer.heading).toBeVisible();                      // step 6
  await footer.subscribe(`test${Date.now()}@example.com`);         // step 7
  await expect(footer.successMessage).toBeVisible();               // step 8
  await expect(footer.successMessage).toContainText('You have been successfully subscribed!');
});