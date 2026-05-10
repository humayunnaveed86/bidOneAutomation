// Auth test data

export const validUser = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  password: 'secret123'
};

export const invalidUsers = {
  badEmail: { name: 'Bad Email', email: 'not-an-email', password: 'pass123' },
  shortPassword: { name: 'Short PW', email: 'short@example.com', password: 'abc' }
};

// Product test data

export const knownProducts = {
  // Seed IDs from backend/src/data/seed.ts – always present on a clean start
  firstProductId: 'p-001',
  secondProductId: 'p-002',
  invalidId: 'does-not-exist'
};

export const productFilters = {
  searchTerm: 'chicken',
  category: 'Dairy',
  minPrice: 20,
  maxPrice: 10
};

export const expectedCategories = [
  'Fresh Produce',
  'Meat & Poultry',
  'Dairy',
  'Seafood',
  'Pantry',
  'Frozen',
  'Beverages',
  'Bakery'
];

export const totalSeedProducts = 18;

// Order test data

export const sampleCustomer = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  address: '1 Queen Street',
  city: 'Auckland',
  postcode: '1010'
};
