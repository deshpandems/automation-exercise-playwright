import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupPage } from '../pages/SignupPage';
import { createUser, deleteUser } from '../utils/api';
import userData from '../test-data/register-user.json';

test('signup with an already registered email shows an error', async ({ page, request }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  // Setup: an account that already exists
  const user = { ...userData, email: `test${Date.now()}@example.com` };
  await createUser(request, user);

  try {
    const home = new HomePage(page);
    const signup = new SignupPage(page);

    await home.goto();                                  // steps 2-3
    await expect(home.logo).toBeVisible();
    await home.signupLoginLink.click();                 // step 4
    await expect(signup.heading).toBeVisible();         // step 5
    await signup.signup(user.name, user.email);         // steps 6-7
    await expect(signup.errorMessage).toBeVisible();    // step 8
  } finally {
    await deleteUser(request, user);                    // cleanup, even on failure
  }
});