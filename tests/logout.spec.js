import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { createUser, deleteUser } from '../utils/api';
import userData from '../test-data/register-user.json';

test('logged-in user can log out', async ({ page, request }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const user = { ...userData, email: `test${Date.now()}@example.com` };
  await createUser(request, user);

  try {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.goto();                                       // steps 2-3
    await expect(home.logo).toBeVisible();
    await home.signupLoginLink.click();                      // step 4
    await expect(login.heading).toBeVisible();               // step 5
    await login.login(user.email, user.password);            // steps 6-7
    await expect(home.loggedInAs(user.name)).toBeVisible();  // step 8
    await home.logoutLink.click();                           // step 9
    await expect(page).toHaveURL(/\/login/);                 // step 10
    await expect(login.heading).toBeVisible();
  } finally {
    await deleteUser(request, user);                         // cleanup, even on failure
  }
});