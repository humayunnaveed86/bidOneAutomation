import { describe, test, expect, beforeAll } from 'vitest';
import { authClient, productsClient, cartClient, ordersClient } from '../api/bidOne.client.js';
import { createUser, addToCart, uniqueEmail } from '../utils/utils.js';
import {
  validUser,
  invalidUsers,
  knownProducts,
  productFilters,
  expectedCategories,
  totalSeedProducts,
  sampleCustomer
} from '../data/testData.js';
import { logger } from '../utils/logger.js';
import { BID_ONE_API_URL } from '../config/env.js';

logger.info(`Running tests against API at: ${BID_ONE_API_URL}`);

// AUTH

describe('Auth – POST /auth/register', () => {
  test('registers a new user and returns a token', async () => {
    const email = uniqueEmail('reg');
    const res = await authClient.register('New User', email, 'pass1234');
    const body = (await res.json()) as { token: string; user: { email: string } };

    expect(res.status).toBe(201);
    expect(typeof body.token).toBe('string');
    expect(body.user.email).toBe(email);
  });

  test('returns 409 for a duplicate email', async () => {
    const email = uniqueEmail('dup');
    await authClient.register(validUser.name, email, validUser.password);
    const res = await authClient.register(validUser.name, email, validUser.password);

    expect(res.status).toBe(409);
  });

  test('returns 400 for an invalid email format', async () => {
    const res = await authClient.register(
      invalidUsers.badEmail.name,
      invalidUsers.badEmail.email,
      invalidUsers.badEmail.password
    );

    expect(res.status).toBe(400);
  });

  test('returns 400 for a password shorter than 6 characters', async () => {
    const res = await authClient.register(
      invalidUsers.shortPassword.name,
      uniqueEmail('short'),
      invalidUsers.shortPassword.password
    );

    expect(res.status).toBe(400);
  });
});

describe('Auth – POST /auth/login', () => {
  const email = uniqueEmail('login');
  const password = validUser.password;

  beforeAll(async () => {
    await authClient.register(validUser.name, email, password);
  });

  test('returns a token for valid credentials', async () => {
    const res = await authClient.login(email, password);
    const body = (await res.json()) as { token: string };

    expect(res.status).toBe(200);
    expect(typeof body.token).toBe('string');
  });

  test('returns 401 for a wrong password', async () => {
    const res = await authClient.login(email, 'wrongpassword');

    expect(res.status).toBe(401);
  });

  test('returns 401 for an unknown email', async () => {
    const res = await authClient.login('nobody@nowhere.com', 'anything');

    expect(res.status).toBe(401);
  });
});

describe('Auth – GET /auth/me', () => {
  test('returns the current user profile with a valid token', async () => {
    const { token, email } = await createUser('Profile User');
    const res = await authClient.me(token);
    const body = (await res.json()) as { email: string; name: string };

    expect(res.status).toBe(200);
    expect(body.email).toBe(email);
  });

  test('returns 401 with no token', async () => {
    const res = await authClient.me('');
    expect(res.status).toBe(401);
  });

  test('returns 401 with a tampered token', async () => {
    const res = await authClient.me('invalid.token.value');
    expect(res.status).toBe(401);
  });
});

// PRODUCTS

describe('Products – GET /products', () => {
  test('returns all 18 seed products', async () => {
    const res = await productsClient.getAll();
    const body = (await res.json()) as { count: number; items: unknown[] };

    expect(res.status).toBe(200);
    expect(body.count).toBe(totalSeedProducts);
    expect(body.items).toHaveLength(totalSeedProducts);
  });

  test('each product has id, name, price, category and stock fields', async () => {
    const res = await productsClient.getAll();
    const body = (await res.json()) as { items: Record<string, unknown>[] };
    const product = body.items[0];

    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('category');
    expect(product).toHaveProperty('stock');
  });

  test('filters by search term', async () => {
    const res = await productsClient.getAll(`search=${productFilters.searchTerm}`);
    const body = (await res.json()) as { items: { name: string }[] };

    expect(res.status).toBe(200);
    expect(body.items.length).toBeGreaterThan(0);
    body.items.forEach((item) => expect(item.name.toLowerCase()).toContain(productFilters.searchTerm));
  });

  test('filters by category', async () => {
    const res = await productsClient.getAll(`category=${productFilters.category}`);
    const body = (await res.json()) as { items: { category: string }[] };

    expect(res.status).toBe(200);
    body.items.forEach((item) => expect(item.category).toBe(productFilters.category));
  });

  test('filters by minPrice', async () => {
    const res = await productsClient.getAll(`minPrice=${productFilters.minPrice}`);
    const body = (await res.json()) as { items: { price: number }[] };

    body.items.forEach((item) => expect(item.price).toBeGreaterThanOrEqual(productFilters.minPrice));
  });

  test('filters by maxPrice', async () => {
    const res = await productsClient.getAll(`maxPrice=${productFilters.maxPrice}`);
    const body = (await res.json()) as { items: { price: number }[] };

    body.items.forEach((item) => expect(item.price).toBeLessThanOrEqual(productFilters.maxPrice));
  });

  test('returns only in-stock items when inStock=true', async () => {
    const res = await productsClient.getAll('inStock=true');
    const body = (await res.json()) as { items: { stock: number }[] };

    body.items.forEach((item) => expect(item.stock).toBeGreaterThan(0));
  });
});

describe('Products – GET /products/categories', () => {
  test('returns the 8 expected seed categories', async () => {
    const res = await productsClient.getCategories();
    const body = (await res.json()) as { categories: string[] };

    expect(res.status).toBe(200);
    expect(body.categories).toHaveLength(8);
    expect(body.categories).toEqual(expect.arrayContaining(expectedCategories));
  });
});

describe('Products – GET /products/:id', () => {
  test('returns a single product for a valid id', async () => {
    const res = await productsClient.getById(knownProducts.firstProductId);
    const body = (await res.json()) as { id: string };

    expect(res.status).toBe(200);
    expect(body.id).toBe(knownProducts.firstProductId);
  });

  test('returns 404 for a non-existent product id', async () => {
    const res = await productsClient.getById(knownProducts.invalidId);
    expect(res.status).toBe(404);
  });
});

// CART

describe('Cart – GET /cart', () => {
  test('returns an empty cart for a new user', async () => {
    const { token } = await createUser();
    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: unknown[] };

    expect(res.status).toBe(200);
    expect(body.items).toHaveLength(0);
  });

  test('returns 401 without a token', async () => {
    const res = await cartClient.getCart('');
    expect(res.status).toBe(401);
  });
});

describe('Cart – POST /cart/items', () => {
  test('adds a product to the cart', async () => {
    const { token } = await createUser();
    await cartClient.addItem(token, knownProducts.firstProductId, 2);

    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: { productId: string; quantity: number }[] };

    expect(body.items).toHaveLength(1);
    expect(body.items[0].productId).toBe(knownProducts.firstProductId);
    expect(body.items[0].quantity).toBe(2);
  
  });
});

describe('Cart – PATCH /cart/items/:productId', () => {
  test('updates the quantity of an existing cart item', async () => {
    const { token } = await createUser();
    await cartClient.addItem(token, knownProducts.firstProductId, 1);
    await cartClient.updateItem(token, knownProducts.firstProductId, 5);

    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: { productId: string; quantity: number }[] };
    const item = body.items.find((i) => i.productId === knownProducts.firstProductId);

    expect(item?.quantity).toBe(5);
  });
});

describe('Cart – DELETE /cart/items/:productId', () => {
  test('removes a single item from the cart', async () => {
    const { token } = await createUser();
    await cartClient.addItem(token, knownProducts.firstProductId, 1);
    await cartClient.addItem(token, knownProducts.secondProductId, 1);

    await cartClient.removeItem(token, knownProducts.firstProductId);

    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: { productId: string }[] };

    expect(body.items.some((i) => i.productId === knownProducts.firstProductId)).toBe(false);
    expect(body.items.some((i) => i.productId === knownProducts.secondProductId)).toBe(true);
  });
});

describe('Cart – DELETE /cart', () => {
  test('clears all items from the cart', async () => {
    const { token } = await createUser();
    await cartClient.addItem(token, knownProducts.firstProductId, 1);
    await cartClient.addItem(token, knownProducts.secondProductId, 1);

    await cartClient.clearCart(token);

    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: unknown[] };

    expect(body.items).toHaveLength(0);
  });
});

// ORDERS

describe('Orders – POST /orders', () => {
  test('places an order and returns status CONFIRMED', async () => {
    const { token } = await createUser();
    await addToCart(token, knownProducts.firstProductId, 1);

    const res = await ordersClient.placeOrder(token, sampleCustomer);
    const body = (await res.json()) as { status: string; id: string };

    expect(res.status).toBe(201);
    expect(body.status).toBe('CONFIRMED');
    expect(typeof body.id).toBe('string');
  });

  test('empties the cart after a successful order', async () => {
    const { token } = await createUser();
    await addToCart(token, knownProducts.firstProductId, 1);
    await ordersClient.placeOrder(token, sampleCustomer);

    const res = await cartClient.getCart(token);
    const body = (await res.json()) as { items: unknown[] };

    expect(body.items).toHaveLength(0);
  });

  test('returns 400 when the cart is empty', async () => {
    const { token } = await createUser();
    const res = await ordersClient.placeOrder(token, sampleCustomer);

    expect(res.status).toBe(400);
  });

  test('returns 401 without a token', async () => {
    const res = await ordersClient.placeOrder('', sampleCustomer);
    expect(res.status).toBe(401);
  });
});

describe('Orders – GET /orders', () => {
  test('returns 401 without a token', async () => {
    const res = await ordersClient.getOrders('');
    expect(res.status).toBe(401);
  });
});

describe('Orders – GET /orders/:id', () => {
  test('returns the correct order by id', async () => {
    const { token } = await createUser();
    await addToCart(token, knownProducts.firstProductId, 1);

    const orderRes = await ordersClient.placeOrder(token, sampleCustomer);
    const order = (await orderRes.json()) as { id: string };

    const res = await ordersClient.getOrderById(token, order.id);
    const body = (await res.json()) as { id: string; status: string };

    expect(res.status).toBe(200);
    expect(body.id).toBe(order.id);
    expect(body.status).toBe('CONFIRMED');
  });

  test('returns 404 for a non-existent order id', async () => {
    const { token } = await createUser();
    const res = await ordersClient.getOrderById(token, 'non-existent-id');

    expect(res.status).toBe(404);
  });
});
