// data/testData.ts
// All test data in one place – no magic strings in test files.

// ── Registration ──────────────────────────────────────────────────────────────

export const testUser = {
  name: "UI Test User",
  password: "uitest123",
};

// ── Checkout delivery details (Step 12) ───────────────────────────────────────
// Full name and email are pre-filled by the app.
// Only address, city and postcode need to be entered manually.

export const checkoutDetails = {
  address: "68-Like in Street",
  city: "Auckland",
  postcode: "0600",
};

// ── Known seed product IDs ────────────────────────────────────────────────────

export const knownProducts = {
  firstProductId: "p-001",
};

// ── Search terms ──────────────────────────────────────────────────────────────

export const searchTerms = {
  validMatch: "chicken",
  noMatch: "zxqnotaproduct999",
};

// ── Invalid credentials ───────────────────────────────────────────────────────

export const invalidCredentials = {
  password: "wrongpassword",
};
