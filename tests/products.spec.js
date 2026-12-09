import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test('product list and first product details are visible', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const detail = new ProductDetailPage(page);

  await home.goto();                                           // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.productsLink.click();                             // step 4
  await expect(page).toHaveURL(/\/products/);                  // step 5
  await expect(products.heading).toBeVisible();

  expect(await products.productCards.count()).toBeGreaterThan(0); // step 6
  await expect(products.productCards.first()).toBeVisible();

  await products.openFirstProduct();                           // step 7
  await expect(page).toHaveURL(/\/product_details\//);         // step 8

  await expect(detail.name).toBeVisible();                     // step 9
  await expect(detail.category).toBeVisible();
  await expect(detail.price).toBeVisible();
  await expect(detail.availability).toBeVisible();
  await expect(detail.condition).toBeVisible();
  await expect(detail.brand).toBeVisible();
});