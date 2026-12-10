import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('a product can be removed from the cart', async ({ page }) => {
  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });

  const added = await products.getProduct(0);
  await products.addToCart(0);                                    // step 4
  await expect(products.continueShoppingButton).toBeVisible();
  await products.continueShoppingButton.click();

  await home.cartLink.click();                                    // step 5
  await expect(page).toHaveURL(/\/view_cart/);                    // step 6
  await expect(cart.rows).toHaveCount(1);
  expect((await cart.getRow(0)).name).toBe(added.name);

  await cart.removeRow(0);                                        // step 7

  await expect(cart.rows).toHaveCount(0);                         // step 8
  await expect(cart.emptyMessage).toBeVisible();
});