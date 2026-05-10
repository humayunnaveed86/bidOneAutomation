// action/bidOne/bidOne.client.ts

import { getHeaders } from "./headers.js";
import { ENV } from "../../config/env.js";

// All calls go to the API backend, not the UI
const base = (ENV as any).apiBaseUrl;

export const apiClient = {
  // Register a new user and return their token
  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<{ token: string; userId: string }> {
    const res = await fetch(`${base}/auth/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password }),
    });
    const data = (await res.json()) as { token: string; user: { id: string } };
    return { token: data.token, userId: data.user.id };
  },

  // Log in an existing user and return their token
  async login(email: string, password: string): Promise<string> {
    const res = await fetch(`${base}/auth/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    const data = (await res.json()) as { token: string };
    return data.token;
  },

  // Add a product to a user's cart
  async addToCart(
    token: string,
    productId: string,
    quantity = 1,
  ): Promise<void> {
    await fetch(`${base}/cart/items`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify({ productId, quantity }),
    });
  },
};
