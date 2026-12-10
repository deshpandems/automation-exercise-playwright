import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CategoryPage } from '../pages/CategoryPage';

test('products can be browsed by category', async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);

  await home.goto();                                              // step 2
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await expect(category.categoryHeading).toBeVisible();           // step 3
  await expect(category.womenToggle).toBeVisible();
  await expect(category.menToggle).toBeVisible();

  await category.openSubCategory('Women', 'Tops');                // steps 4-5
  await expect(page).toHaveURL(/\/category_products\//);          // step 6
  await expect(category.pageTitle).toHaveText(/Women - Tops Products/i);

  await category.openSubCategory('Men', 'Tshirts');               // step 7
  await expect(page).toHaveURL(/\/category_products\//);          // step 8
  await expect(category.pageTitle).toHaveText(/Men - Tshirts Products/i);
});