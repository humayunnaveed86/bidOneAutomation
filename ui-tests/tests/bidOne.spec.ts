// Single test, single browser session, no repeated steps.

import { test, expect }  from '@playwright/test';
import { AuthPage }       from '../pages/AuthPage.js';
import { CataloguePage }  from '../pages/CataloguePage.js';
import { CartPage }       from '../pages/CartPage.js';
import { testUser, checkoutDetails } from '../data/testData.js';
import { gmailAddress, randomPassword } from '../Utils/utils.js';
import { BidOne } from '../config/env.js';

test.describe('@e2e Bidshop – Complete Purchase', () => {
  test('Bidone - Register, login, add to cart, checkout and return to shop', async ({ page }) => {

    const auth      = new AuthPage(page);
    const catalogue = new CataloguePage(page);
    const cart      = new CartPage(page);

    const userName  = testUser.name;
    const email     = gmailAddress('shopper');
    const password  = randomPassword();
    const firstName = userName.split(' ')[0];

    // Open homepage
    await auth.goto();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/');

    // Click Register
    await auth.registerLink.click();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/register');

    // Enter full name and random gmail address
    await auth.registerNameInput.fill(userName);
    await auth.registerEmailInput.fill(email);

    // Enter random 6-digit password
    await auth.registerPasswordInput.fill(password);

    // Click Create Account
    await auth.registerSubmitButton.click();

    // Verify "Kia ora, {firstName}"
    await expect(auth.welcomeText).toBeVisible();
    await expect(
      page.getByText(new RegExp(`Kia ora,?\\s*${firstName}`, 'i'))
    ).toBeVisible();

    // Click Cart, verify /cart
    await auth.cartHeaderButton.click();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/cart');

    // Click shop logo, verify back on /
    await page.locator('header a[href="/"]').first().click();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/');

    // Add first product to cart
    await catalogue.addToCartButtons.first().click();

    // Verify cart badge shows 1, click to open /cart
    await expect(
      page.getByText(/cart/i).filter({ hasText: /1/ })
        .or(page.locator('[data-testid="cart-count"]').filter({ hasText: '1' }))
    ).toBeVisible();
    await catalogue.cartBadge.click();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/cart');

    // Click Continue to checkout
    await cart.continueToCheckoutButton.click();
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/checkout');

    // Verify pre-filled fields, enter address details
    await expect(page.getByLabel(/full name/i)).toHaveValue(userName);
    await expect(page.getByLabel(/email/i)).toHaveValue(email);
    await cart.fillDeliveryDetails(
      checkoutDetails.address,
      checkoutDetails.city,
      checkoutDetails.postcode,
    );

    // Click Place order, verify confirmation
    await cart.placeOrderButton.click();
    await expect(
      page.getByText(/confirmed|thank you|order placed|success/i)
    ).toBeVisible({ timeout: 10000 });

    // Click Continue shopping
    await cart.continueShoppingButton.click();

    // Verify back on homepage
    await expect(page).toHaveURL(BidOne.uiBaseUrl + '/');

  });
});