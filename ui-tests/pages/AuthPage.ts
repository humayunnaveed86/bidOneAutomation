// pages/AuthPage.ts
// Page Object for the Register flow and header navigation.

import { type Page, type Locator } from "@playwright/test";

export class AuthPage {
  readonly page: Page;

  // Header navigation
  readonly registerLink: Locator;
  readonly loginLink: Locator;
  readonly cartHeaderButton: Locator;
  readonly shopButton: Locator;

  // Register form
  readonly registerNameInput: Locator;
  readonly registerEmailInput: Locator;
  readonly registerPasswordInput: Locator;
  readonly registerSubmitButton: Locator;

  // Post-registration – "Kia ora" greeting
  readonly welcomeText: Locator;

  constructor(page: Page) {
    this.page = page;

    // Header links
    this.registerLink = page.getByRole("link", { name: /register/i });
    this.loginLink = page.getByRole("link", { name: /login/i });
    this.cartHeaderButton = page.getByRole("link", { name: /cart/i });

    // Shop logo – the red 's' that links back to /
    // Tries the header home link first, falls back to any logo-style link
    this.shopButton = page.locator('header a[href="/"]').first();

    // Register form
    this.registerNameInput = page.getByLabel(/full name/i);
    this.registerEmailInput = page.getByLabel(/email/i);
    this.registerPasswordInput = page.getByLabel(/password/i);
    this.registerSubmitButton = page.getByRole("button", {
      name: /create account/i,
    });

    // "Kia ora" greeting shown after registration
    this.welcomeText = page.getByText(/kia ora/i);
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }
}
