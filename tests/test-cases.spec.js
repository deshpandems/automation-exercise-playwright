import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TestCasesPage } from '../pages/TestCasesPage';

test('test cases page opens from the home page', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const testCases = new TestCasesPage(page);

  await home.goto();                                          // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });
  await home.testCasesLink.click();                           // step 4
  await expect(page).toHaveURL(/\/test_cases/);               // step 5
  await expect(testCases.heading).toBeVisible();
});