const request = require('supertest');
const createApp = require('../src/app');

describe('Cart API', () => {
  const app = createApp();
  const product = { productId: 'p-101', name: 'Wireless Mouse', price: 25.5, quantity: 2 };

  test('adds an item and calculates totals', async () => {
    const response = await request(app).post('/api/carts/user-1/items').send(product).expect(201);
    expect(response.body.totalItems).toBe(2);
    expect(response.body.totalAmount).toBe(51);
  });

  test('merges duplicate products by increasing quantity', async () => {
    const response = await request(app).post('/api/carts/user-1/items').send({ ...product, quantity: 1 }).expect(201);
    expect(response.body.items[0].quantity).toBe(3);
    expect(response.body.totalAmount).toBe(76.5);
  });

  test('updates and removes cart items', async () => {
    await request(app).patch('/api/carts/user-1/items/p-101').send({ quantity: 4 }).expect(200);
    const response = await request(app).delete('/api/carts/user-1/items/p-101').expect(200);
    expect(response.body.items).toEqual([]);
    expect(response.body.totalAmount).toBe(0);
  });

  test('rejects invalid product input', async () => {
    const response = await request(app).post('/api/carts/user-2/items').send({ productId: 'x', price: -3, quantity: 1 }).expect(400);
    expect(response.body.error).toBe('name is required');
  });
});
