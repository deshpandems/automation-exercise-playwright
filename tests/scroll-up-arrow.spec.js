import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FooterPage } from '../pages/FooterPage';
import { ScrollPage } from '../pages/ScrollPage';

test('the arrow button scrolls the page back to the top', async ({ page }) => {
  const home = new HomePage(page);
  const footer = new FooterPage(page);
  const scroll = new ScrollPage(page);

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });

  await scroll.scrollToBottom();                                  // step 4
  await expect(footer.heading).toBeVisible();                     // step 5
  expect(await scroll.scrollPosition()).toBeGreaterThan(500);     // we really are at the bottom

  await expect(scroll.scrollUpArrow).toBeVisible();
  await scroll.scrollUpArrow.click();                             // step 6

  await expect.poll(() => scroll.scrollPosition()).toBeLessThan(100); // step 7
  await expect(scroll.heroText).toBeInViewport();
});