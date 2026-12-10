import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import userData from '../test-data/register-user.json';

// Checks that an address block shows every detail entered at registration
async function expectAddressMatches(addressBlock, user) {
  await expect(addressBlock).toContainText(`${user.firstName} ${user.lastName}`);
  await expect(addressBlock).toContainText(user.company);
  await expect(addressBlock).toContainText(user.address);
  await expect(addressBlock).toContainText(user.address2);
  await expect(addressBlock).toContainText(user.city);
  await expect(addressBlock).toContainText(user.state);
  await expect(addressBlock).toContainText(user.zipcode);
  await expect(addressBlock).toContainText(user.country);
  await expect(addressBlock).toContainText(user.mobile);
}

test('delivery and billing addresses match the registration address', async ({ page }) => {
  const home = new HomePage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const signup = new SignupPage(page);
  const accountInfo = new AccountInfoPage(page);
  const status = new AccountStatusPage(page);
  const user = { ...userData, email: `test${Date.now()}@example.com` };

  await home.goto();                                              // steps 2-3
  await expect(home.logo).toBeVisible({ timeout: 15000 });

  await home.signupLoginLink.click();                             // step 4
  await expect(signup.heading).toBeVisible();
  await signup.signup(user.name, user.email);                     // step 5
  await expect(accountInfo.heading).toBeVisible();
  await accountInfo.createAccount(user);

  await expect(status.created).toBeVisible();                     // step 6
  await status.continueButton.click();
  await expect(home.loggedInAs(user.name)).toBeVisible();         // step 7

  await products.addToCart(0);                                    // step 8
  await expect(products.continueShoppingButton).toBeVisible();
  await products.continueShoppingButton.click();

  await home.cartLink.click();                                    // step 9
  await expect(page).toHaveURL(/\/view_cart/);                    // step 10
  await expect(cart.rows).toHaveCount(1);

  await checkout.proceedToCheckoutButton.click();                 // step 11

  await expect(checkout.deliveryAddress).toBeVisible();           // step 12
  await expectAddressMatches(checkout.deliveryAddress, user);

  await expect(checkout.billingAddress).toBeVisible();            // step 13
  await expectAddressMatches(checkout.billingAddress, user);

  await home.deleteAccountLink.click();                           // step 14
  await expect(status.deleted).toBeVisible();                     // step 15
  await status.continueButton.click();
});