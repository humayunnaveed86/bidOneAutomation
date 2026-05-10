import { getHeaders } from './headers.js';
import { BID_ONE_API_URL } from '../config/env.js';

// Auth

export const authClient = {
  register(name: string, email: string, password: string) {
    return fetch(`${BID_ONE_API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password })
    });
  },

  login(email: string, password: string) {
    return fetch(`${BID_ONE_API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    });
  },

  me(token: string) {
    return fetch(`${BID_ONE_API_URL}/auth/me`, {
      method: 'GET',
      headers: getHeaders(token)
    });
  }
};

// Products

export const productsClient = {
  getAll(query?: string) {
    const url = query ? `${BID_ONE_API_URL}/products?${query}` : `${BID_ONE_API_URL}/products`;
    return fetch(url, { method: 'GET', headers: getHeaders() });
  },

  getCategories() {
    return fetch(`${BID_ONE_API_URL}/products/categories`, {
      method: 'GET',
      headers: getHeaders()
    });
  },

  getById(id: string) {
    return fetch(`${BID_ONE_API_URL}/products/${id}`, {
      method: 'GET',
      headers: getHeaders()
    });
  }
};

// Cart

export const cartClient = {
  getCart(token: string) {
    return fetch(`${BID_ONE_API_URL}/cart`, {
      method: 'GET',
      headers: getHeaders(token)
    });
  },

  addItem(token: string, productId: string, quantity: number) {
    return fetch(`${BID_ONE_API_URL}/cart/items`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify({ productId, quantity })
    });
  },

  updateItem(token: string, productId: string, quantity: number) {
    return fetch(`${BID_ONE_API_URL}/cart/items/${productId}`, {
      method: 'PATCH',
      headers: getHeaders(token),
      body: JSON.stringify({ quantity })
    });
  },

  removeItem(token: string, productId: string) {
    return fetch(`${BID_ONE_API_URL}/cart/items/${productId}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    });
  },

  clearCart(token: string) {
    return fetch(`${BID_ONE_API_URL}/cart`, {
      method: 'DELETE',
      headers: getHeaders(token)
    });
  }
};

// Orders

export const ordersClient = {
  placeOrder(token: string, customer: Record<string, string>) {
    return fetch(`${BID_ONE_API_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify({ customer })
    });
  },

  getOrders(token: string) {
    return fetch(`${BID_ONE_API_URL}/orders`, {
      method: 'GET',
      headers: getHeaders(token)
    });
  },

  getOrderById(token: string, id: string) {
    return fetch(`${BID_ONE_API_URL}/orders/${id}`, {
      method: 'GET',
      headers: getHeaders(token)
    });
  }
};
