import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BrandsPage } from '../pages/BrandsPage';

test('products can be browsed by brand', async ({ page }) => {
  const home = new HomePage(page);
  const brands = new BrandsPage(page);

  await home.goto();                                              // step 2
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.productsLink.click();                                // step 3
  await expect(page).toHaveURL(/\/products/);

  await expect(brands.heading).toBeVisible();                     // step 4
  await expect(brands.brandLink('Polo')).toBeVisible();
  await expect(brands.brandLink('H&M')).toBeVisible();

  await brands.openBrand('Polo');                                 // step 5
  await expect(page).toHaveURL(/\/brand_products\/Polo/);         // step 6
  await expect(brands.pageTitle).toHaveText(/Brand - Polo Products/i);
  await expect(brands.productCards.first()).toBeVisible();

  await brands.openBrand('H&M');                                  // step 7
  await expect(page).toHaveURL(/\/brand_products\/H&M/);          // step 8
  await expect(brands.pageTitle).toHaveText(/Brand - H&M Products/i);
  await expect(brands.productCards.first()).toBeVisible();
});