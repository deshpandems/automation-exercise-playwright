import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { createUser, deleteUser } from '../utils/api';
import userData from '../test-data/register-user.json';
import card from '../test-data/payment.json';

test('login first, then place an order and delete the account', async ({ page, request }) => {
  const user = { ...userData, email: `test${Date.now()}@example.com` };
  await createUser(request, user);                                // setup through the API

  try {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const payment = new PaymentPage(page);
    const status = new AccountStatusPage(page);

    await home.goto();                                            // steps 2-3
    await expect(home.logo).toBeVisible({ timeout: 15000 });

    await home.signupLoginLink.click();                           // step 4
    await expect(login.heading).toBeVisible();
    await login.login(user.email, user.password);                 // step 5
    await expect(home.loggedInAs(user.name)).toBeVisible();       // step 6

    await products.addToCart(0);                                  // step 7
    await expect(products.continueShoppingButton).toBeVisible();
    await products.continueShoppingButton.click();

    await home.cartLink.click();                                  // step 8
    await expect(page).toHaveURL(/\/view_cart/);                  // step 9
    await expect(cart.rows).toHaveCount(1);

    await checkout.proceedToCheckoutButton.click();               // step 10

    await expect(checkout.deliveryAddress).toBeVisible();         // step 11
    await expect(checkout.deliveryAddress).toContainText(`${user.firstName} ${user.lastName}`);
    await expect(checkout.deliveryAddress).toContainText(user.address);
    await expect(checkout.deliveryAddress).toContainText(user.city);
    await expect(checkout.orderReview).toBeVisible();
    await expect(cart.rows).toHaveCount(1);

    await checkout.placeOrder('Please deliver between 9 am and 5 pm.'); // step 12

    await payment.pay(card);                                      // steps 13-14
    await expect(payment.successMessage).toBeVisible();           // step 15

    await home.deleteAccountLink.click();                         // step 16
    await expect(status.deleted).toBeVisible();                   // step 17
    await status.continueButton.click();
  } finally {
    await deleteUser(request, user);  // cleanup if the test stopped before step 16
  }
});