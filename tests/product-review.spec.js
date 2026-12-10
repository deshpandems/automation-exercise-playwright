import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test('a review can be submitted on a product page', async ({ page }) => {
  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const detail = new ProductDetailPage(page);

  await home.goto();                                              // step 2
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.productsLink.click();                                // step 3
  await expect(page).toHaveURL(/\/products/);                     // step 4
  await expect(products.heading).toBeVisible();

  await products.openFirstProduct();                              // step 5
  await expect(page).toHaveURL(/\/product_details\//);
  await expect(detail.writeReviewHeading).toBeVisible();          // step 6

  await detail.submitReview({                                     // steps 7-8
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    review: 'Great product, this is a test review.',
  });

  await expect(detail.reviewSuccess).toBeVisible();               // step 9
});