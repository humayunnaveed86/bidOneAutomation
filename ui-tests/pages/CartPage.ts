// pages/CartPage.ts
// Page Object for http://localhost:5173/cart and http://localhost:5173/checkout

import { type Page, type Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;

  // Cart page – http://localhost:5173/cart
  readonly cartItems: Locator;
  readonly emptyMessage: Locator;
  readonly continueToCheckoutButton: Locator; // Step 11

  // Checkout page – http://localhost:5173/checkout
  // Full name and email are pre-filled by the app (Step 12)
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly postcodeInput: Locator;
  readonly placeOrderButton: Locator; // Step 13

  // Order confirmation page
  readonly continueShoppingButton: Locator; // Step 14

  constructor(page: Page) {
    this.page = page;

    // Cart page
    this.cartItems = page.locator('[data-testid="cart-item"], .cart-item');
    this.emptyMessage = page.getByText(/empty|no items/i);
    this.continueToCheckoutButton = page.getByRole("button", {
      name: /continue to checkout/i,
    });

    // Checkout form – only address, city, postcode need filling
    this.addressInput = page.getByLabel(/street address/i);
    this.cityInput = page.getByLabel(/city/i);
    this.postcodeInput = page.getByLabel(/postcode/i);
    this.placeOrderButton = page.getByRole("button", { name: /place order/i });

    // Confirmation page
    this.continueShoppingButton = page
      .getByRole("button", { name: /continue shopping/i })
      .or(page.getByRole("link", { name: /continue shopping/i }));
  }

  // Navigate directly to cart
  async goto(): Promise<void> {
    await this.page.goto("/cart");
  }

  // Step 12 – fill only the fields the app does not pre-fill
  async fillDeliveryDetails(
    address: string,
    city: string,
    postcode: string,
  ): Promise<void> {
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.postcodeInput.fill(postcode);
  }
}
