class CartService {
  constructor() {
    this.carts = new Map();
  }

  getCart(userId) {
    return this.carts.get(String(userId)) || this.createCart(userId);
  }

  createCart(userId) {
    const cart = { userId: String(userId), items: [] };
    this.carts.set(String(userId), cart);
    return cart;
  }

  addItem(userId, product) {
    this.validateProduct(product);
    const cart = this.getCart(userId);
    const existingItem = cart.items.find((item) => item.productId === String(product.productId));

    if (existingItem) {
      existingItem.quantity += product.quantity;
    } else {
      cart.items.push({
        productId: String(product.productId),
        name: product.name.trim(),
        price: product.price,
        quantity: product.quantity
      });
    }
    return this.formatCart(cart);
  }

  updateItem(userId, productId, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('quantity must be a positive integer');
    }
    const cart = this.getCart(userId);
    const item = cart.items.find((cartItem) => cartItem.productId === String(productId));
    if (!item) throw new Error('Item not found in cart');
    item.quantity = quantity;
    return this.formatCart(cart);
  }

  removeItem(userId, productId) {
    const cart = this.getCart(userId);
    const index = cart.items.findIndex((item) => item.productId === String(productId));
    if (index === -1) throw new Error('Item not found in cart');
    cart.items.splice(index, 1);
    return this.formatCart(cart);
  }

  clearCart(userId) {
    const cart = this.getCart(userId);
    cart.items = [];
    return this.formatCart(cart);
  }

  formatCart(cart) {
    const items = cart.items.map((item) => ({ ...item, subtotal: Number((item.price * item.quantity).toFixed(2)) }));
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = Number(items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
    return { userId: cart.userId, items, totalItems, totalAmount };
  }

  validateProduct({ productId, name, price, quantity }) {
    if (!productId || typeof productId !== 'string') throw new Error('productId is required');
    if (!name || typeof name !== 'string' || !name.trim()) throw new Error('name is required');
    if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) throw new Error('price must be a non-negative number');
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error('quantity must be a positive integer');
  }
}

module.exports = CartService;
