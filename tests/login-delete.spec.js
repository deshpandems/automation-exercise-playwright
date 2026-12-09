import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import userData from '../test-data/register-user.json';

test('login with a valid user and delete the account', async ({ page, request }) => {
  await page.route(/googlesyndication|doubleclick|adservice/, route => route.abort());

  // Setup: create a fresh account through the API
  const user = { ...userData, email: `test${Date.now()}@example.com` };
  const fields = {
    name: user.name, email: user.email, password: user.password, title: 'Mr',
    birth_date: '10', birth_month: '5', birth_year: '1998',
    firstname: user.firstName, lastname: user.lastName, company: user.company,
    address1: user.address, address2: user.address2, country: user.country,
    zipcode: user.zipcode, state: user.state, city: user.city, mobile_number: user.mobile,
  };
  const boundary = '----pwboundary' + Date.now();
  const body = Object.entries(fields)
    .map(([k, v]) => `--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`)
    .join('') + `--${boundary}--\r\n`;

  const created = await request.post('https://automationexercise.com/api/createAccount', {
    headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}` },
    data: Buffer.from(body),
  });
  expect(await created.text()).toContain('User created!');

  const home = new HomePage(page);
  const login = new LoginPage(page);
  const status = new AccountStatusPage(page);

  await home.goto();                                        // steps 2-3
  await expect(home.logo).toBeVisible();
  await home.signupLoginLink.click();                       // step 4
  await expect(login.heading).toBeVisible();                // step 5
  await login.login(user.email, user.password);             // steps 6-7
  await expect(home.loggedInAs(user.name)).toBeVisible();   // step 8
  await home.deleteAccountLink.click();                     // step 9
  await expect(status.deleted).toBeVisible();               // step 10
});