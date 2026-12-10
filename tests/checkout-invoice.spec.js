import fs from 'fs';
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { PaymentPage } from '../pages/PaymentPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';
import userData from '../test-data/register-user.json';
import card from '../test-data/payment.json';

test('order can be placed and the invoice downloaded', async ({ page }) => {
  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const signup = new SignupPage(page);
  const accountInfo = new AccountInfoPage(page);
  const status = new AccountStatusPage(page);
  const payment = new PaymentPage(page);
  const confirmation = new OrderConfirmationPage(page);
  const user = { ...userData, email: `test${Date.now()}@example.com` };

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });

  await products.addToCart(0);                                    // step 4
  await expect(products.continueShoppingButton).toBeVisible();
  await products.continueShoppingButton.click();

  await home.cartLink.click();                                    // step 5
  await expect(page).toHaveURL(/\/view_cart/);                    // step 6
  await expect(cart.rows).toHaveCount(1);

  await checkout.proceedToCheckoutButton.click();                 // step 7
  await expect(checkout.registerLoginLink).toBeVisible();
  await checkout.registerLoginLink.click();                       // step 8

  await expect(signup.heading).toBeVisible();                     // step 9
  await signup.signup(user.name, user.email);
  await expect(accountInfo.heading).toBeVisible();
  await accountInfo.createAccount(user);

  await expect(status.created).toBeVisible();                     // step 10
  await status.continueButton.click();
  await expect(home.loggedInAs(user.name)).toBeVisible();         // step 11

  await home.cartLink.click();                                    // step 12
  await checkout.proceedToCheckoutButton.click();                 // step 13

  await expect(checkout.deliveryAddress).toBeVisible();           // step 14
  await expect(checkout.orderReview).toBeVisible();
  await expect(cart.rows).toHaveCount(1);

  await checkout.placeOrder('Please deliver between 9 am and 5 pm.'); // step 15

  await payment.pay(card);                                        // steps 16-17
  await expect(payment.successMessage).toBeVisible();             // step 18

  const download = await confirmation.downloadInvoice();          // step 19
  expect(download.suggestedFilename()).toMatch(/invoice/i);
  const savedPath = await download.path();
  expect(fs.statSync(savedPath).size).toBeGreaterThan(0);

  await confirmation.continueButton.click();                      // step 20

  await home.deleteAccountLink.click();                           // step 21
  await expect(status.deleted).toBeVisible();                     // step 22
  await status.continueButton.click();
});