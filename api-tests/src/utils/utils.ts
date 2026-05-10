import { authClient, cartClient } from '../api/bidOne.client.js';

/** Returns a unique email address on every call to prevent collisions. */
export function uniqueEmail(prefix = 'user'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@example.com`;
}

/** Registers a fresh user and returns their token and email. */
export async function createUser(
  name = 'Test User',
  password = 'password123'
): Promise<{ token: string; email: string; password: string }> {
  const email = uniqueEmail();
  const res = await authClient.register(name, email, password);
  const data = (await res.json()) as { token: string };
  return { token: data.token, email, password };
}

/** Adds a product to a user's cart. */
export async function addToCart(token: string, productId: string, quantity = 1): Promise<void> {
  await cartClient.addItem(token, productId, quantity);
}
