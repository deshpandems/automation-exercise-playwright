import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupPage } from '../pages/SignupPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { newUser } from '../Test-data/user.';

test('Register and delete a user', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  const home = new HomePage(page);
  const signup = new SignupPage(page);
  const accountInfo = new AccountInfoPage(page);
  const status = new AccountStatusPage(page);
  const user = newUser();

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