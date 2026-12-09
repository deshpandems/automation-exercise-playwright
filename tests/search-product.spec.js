import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

test('searching for a product shows related products', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const searchTerm = 'Blue Top';

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.productsLink.click();                                // step 4
  await expect(page).toHaveURL(/\/products/);                     // step 5
  await expect(products.heading).toBeVisible();

  await products.search(searchTerm);                              // step 6
  await expect(products.searchedHeading).toBeVisible();           // step 7

  await expect(products.productCards.first()).toBeVisible();      // step 8
  const names = await products.productNames.allTextContents();
  expect(names.length).toBeGreaterThan(0);
  expect(names).toContain(searchTerm);                            // the searched product is listed
  for (const name of names) {
    expect(name.toLowerCase()).toContain(searchTerm.toLowerCase());
  }
});