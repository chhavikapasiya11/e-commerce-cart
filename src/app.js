const express = require('express');
const CartService = require('./cartService');

function createApp(cartService = new CartService()) {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/api/carts/:userId', (req, res) => res.json(cartService.formatCart(cartService.getCart(req.params.userId))));
  app.post('/api/carts/:userId/items', (req, res) => {
    try { res.status(201).json(cartService.addItem(req.params.userId, req.body)); }
    catch (error) { res.status(400).json({ error: error.message }); }
  });
  app.patch('/api/carts/:userId/items/:productId', (req, res) => {
    try { res.json(cartService.updateItem(req.params.userId, req.params.productId, req.body.quantity)); }
    catch (error) { res.status(error.message === 'Item not found in cart' ? 404 : 400).json({ error: error.message }); }
  });
  app.delete('/api/carts/:userId/items/:productId', (req, res) => {
    try { res.json(cartService.removeItem(req.params.userId, req.params.productId)); }
    catch (error) { res.status(404).json({ error: error.message }); }
  });
  app.delete('/api/carts/:userId', (req, res) => res.json(cartService.clearCart(req.params.userId)));
  return app;
}

module.exports = createApp;
