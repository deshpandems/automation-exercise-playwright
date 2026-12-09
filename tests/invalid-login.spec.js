import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test('login with incorrect email and password shows an error', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const login = new LoginPage(page);

  await home.goto();                                       // steps 2-3
  await expect(home.logo).toBeVisible();
  await home.signupLoginLink.click();                      // step 4
  await expect(login.heading).toBeVisible();               // step 5
  await login.login('nobody@example.com', 'wrongpass123'); // steps 6-7
  await expect(login.errorMessage).toBeVisible();          // step 8
});