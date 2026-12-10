import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { createUser, deleteUser } from '../utils/api';
import userData from '../test-data/register-user.json';

// Reads the product names from every row in the cart
async function cartNames(cart) {
  const count = await cart.rows.count();
  const names = [];
  for (let i = 0; i < count; i++) {
    names.push((await cart.getRow(i)).name);
  }
  return names;
}

test('searched products stay in the cart after login', async ({ page, request }) => {
  const user = { ...userData, email: `test${Date.now()}@example.com` };
  await createUser(request, user);                                // account for step 10

  try {
    const home = new HomePage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);
    const login = new LoginPage(page);
    const searchTerm = 'Blue Top';

    await home.goto();                                            // step 2
    await expect(home.logo).toBeVisible({ timeout: 15000 });
    await home.productsLink.click();                              // step 3
    await expect(page).toHaveURL(/\/products/);                   // step 4
    await expect(products.heading).toBeVisible();

    await products.search(searchTerm);                            // step 5
    await expect(products.searchedHeading).toBeVisible();         // step 6

    await expect(products.productCards.first()).toBeVisible();    // step 7
    const found = await products.productNames.allTextContents();
    expect(found.length).toBeGreaterThan(0);
    for (const name of found) {
      expect(name.toLowerCase()).toContain(searchTerm.toLowerCase());
    }

    for (let i = 0; i < found.length; i++) {                      // step 8
      await products.addToCart(i);
      await expect(products.continueShoppingButton).toBeVisible();
      await products.continueShoppingButton.click();
    }

    await home.cartLink.click();                                  // step 9
    await expect(page).toHaveURL(/\/view_cart/);
    await expect(cart.rows).toHaveCount(found.length);
    expect(await cartNames(cart)).toEqual(expect.arrayContaining(found));

    await home.signupLoginLink.click();                           // step 10
    await expect(login.heading).toBeVisible();
    await login.login(user.email, user.password);
    await expect(home.loggedInAs(user.name)).toBeVisible();

    await home.cartLink.click();                                  // step 11
    await expect(page).toHaveURL(/\/view_cart/);

    await expect(cart.rows).toHaveCount(found.length);            // step 12
    expect(await cartNames(cart)).toEqual(expect.arrayContaining(found));
  } finally {
    await deleteUser(request, user);                              // cleanup
  }
});