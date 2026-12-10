import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

const toNumber = text => Number(text.replace(/[^\d]/g, '')); // "Rs. 500" -> 500

test('two products can be added to the cart with correct totals', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.productsLink.click();                                // step 4
  await expect(products.productCards.first()).toBeVisible();

  const first = await products.getProduct(0);
  const second = await products.getProduct(1);

  await products.addToCart(0);                                    // step 5
  await expect(products.continueShoppingButton).toBeVisible();
  await products.continueShoppingButton.click();                  // step 6

  await products.addToCart(1);                                    // step 7
  await expect(products.viewCartLink).toBeVisible();
  await products.viewCartLink.click();                            // step 8

  await expect(page).toHaveURL(/\/view_cart/);
  await expect(cart.rows).toHaveCount(2);                         // step 9

  const row1 = await cart.getRow(0);
  const row2 = await cart.getRow(1);
  expect(row1.name).toBe(first.name);
  expect(row2.name).toBe(second.name);

  expect(row1.price).toBe(first.price);                           // step 10
  expect(row2.price).toBe(second.price);
  expect(row1.quantity).toBe('1');
  expect(row2.quantity).toBe('1');
  expect(toNumber(row1.total)).toBe(toNumber(row1.price) * Number(row1.quantity));
  expect(toNumber(row2.total)).toBe(toNumber(row2.price) * Number(row2.quantity));
});