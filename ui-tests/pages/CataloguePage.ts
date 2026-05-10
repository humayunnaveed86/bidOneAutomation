// pages/CataloguePage.ts
// Page Object for http://localhost:5173/ – the product catalogue.

import { type Page, type Locator } from "@playwright/test";

export class CataloguePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly addToCartButtons: Locator;
  readonly productLinks: Locator;

  // Cart badge in the header – shows "Cart 1" after an item is added
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search box on the catalogue page
    this.searchInput = page.getByPlaceholder(/search/i);

    // "Add to cart" buttons on product cards
    this.addToCartButtons = page.getByRole("button", { name: /add to cart/i });

    // Product card links
    this.productLinks = page.locator('a[href*="/products/"]');

    // Header cart link showing "Cart" with a red count badge
    this.cartBadge = page.getByRole("link", { name: /cart/i });
  }

  // Step 8 – navigate to http://localhost:5173/
  async goto(): Promise<void> {
    await this.page.goto("/");
    await this.page.waitForLoadState("networkidle");
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.page.waitForTimeout(500);
  }

  // Step 9 – click "Add to cart" on the first visible product
  async addFirstProductToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
  }
}
