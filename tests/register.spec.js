import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupPage } from '../pages/SignupPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import userData from '../test-data/register-user.json';
test('Register and delete a user', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const signup = new SignupPage(page);
  const accountInfo = new AccountInfoPage(page);
  const status = new AccountStatusPage(page);

  // newUser is plain JSON data (an object), not a function.
  // Make the email unique so the site doesn't reject a repeat registration.
  const user = {...userData,email: `user_${Date.now()}@example.com`};

  await home.goto();
  await expect(home.logo).toBeVisible();
  await home.signupLoginLink.click();

  await expect(signup.heading).toBeVisible();
  await signup.signup(user.name, user.email);

  await expect(accountInfo.heading).toBeVisible();
  await accountInfo.createAccount(user);

  await expect(status.created).toBeVisible();
  await status.continueButton.click();
  await expect(home.loggedInAs(user.name)).toBeVisible();

  await home.deleteAccountLink.click();
  await expect(status.deleted).toBeVisible();
  await status.continueButton.click();
});