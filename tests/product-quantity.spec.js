import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';

test('product added with quantity 4 shows quantity 4 in the cart', async ({ page }) => {
  // DIAGNOSTIC: print what the page does
  page.on('request', r => { if (r.method() === 'POST') console.log('POST ->', r.url()); });
  page.on('pageerror', e => console.log('PAGE ERROR ->', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE ->', m.text()); });

  const home = new HomePage(page);
  const detail = new ProductDetailPage(page);
  const cart = new CartPage(page);

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.openFirstProduct();                                  // step 4

  await expect(page).toHaveURL(/\/product_details\//);            // step 5
  await page.waitForLoadState('load');
  await expect(detail.name).toBeVisible();
  const productName = (await detail.name.textContent()).trim();

  await detail.setQuantity(4);                                    // step 6
  await expect(detail.quantityInput).toHaveValue('4');
  await detail.addToCartButton.click();                           // step 7

  await expect(page.locator('#cartModal')).toBeVisible({ timeout: 15000 });
  await detail.viewCartLink.click();                              // step 8

  await expect(page).toHaveURL(/\/view_cart/);                    // step 9
  await expect(cart.rows).toHaveCount(1);
  const row = await cart.getRow(0);
  expect(row.name).toBe(productName);
  expect(row.quantity).toBe('4');
});