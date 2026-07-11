# E-Commerce Cart API

A small RESTful backend service for managing an e-commerce shopping cart. It supports adding products, updating quantities, removing products, clearing carts, and automatically calculating totals.

## Internship details

- **Intern ID:** CITS3714
- **Role:** Backend Developer Intern

## Tech stack

- Node.js
- Express.js
- Jest and Supertest

## Run locally

```bash
npm install
npm start
```

The API starts at `http://localhost:3000`.

## Test

```bash
npm test
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/health` | Health check |
| GET | `/api/carts/:userId` | Get a cart |
| POST | `/api/carts/:userId/items` | Add an item |
| PATCH | `/api/carts/:userId/items/:productId` | Change an item quantity |
| DELETE | `/api/carts/:userId/items/:productId` | Remove an item |
| DELETE | `/api/carts/:userId` | Empty a cart |

### Add an item example

```json
POST /api/carts/user-1/items
{
  "productId": "p-101",
  "name": "Wireless Mouse",
  "price": 25.5,
  "quantity": 2
}
```

### Response example

```json
{
  "userId": "user-1",
  "items": [{ "productId": "p-101", "name": "Wireless Mouse", "price": 25.5, "quantity": 2, "subtotal": 51 }],
  "totalItems": 2,
  "totalAmount": 51
}
```

## Notes

Cart data is stored in memory for simplicity. Replace `CartService` with a database-backed repository for production use.
