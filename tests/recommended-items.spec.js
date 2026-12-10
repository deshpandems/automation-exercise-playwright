import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RecommendedItemsPage } from '../pages/RecommendedItemsPage';
import { CartPage } from '../pages/CartPage';

test('a recommended product can be added to the cart', async ({ page }) => {
  const home = new HomePage(page);
  const recommended = new RecommendedItemsPage(page);
  const cart = new CartPage(page);

  await home.goto();                                              // step 2
  await expect(home.logo).toBeVisible({ timeout: 15000 });

  await recommended.scrollToBottom();                             // step 3
  await expect(recommended.heading).toBeVisible();                // step 4
  await expect(recommended.firstProduct).toBeVisible();

  const productName = (await recommended.firstProductName.textContent()).trim();
  await recommended.firstAddToCart.click();                       // step 5

  await expect(recommended.viewCartLink).toBeVisible();
  await recommended.viewCartLink.click();                         // step 6

  await expect(page).toHaveURL(/\/view_cart/);                    // step 7
  await expect(cart.rows).toHaveCount(1);
  expect((await cart.getRow(0)).name).toBe(productName);
});