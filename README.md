# Development Technical Assessment (MERN Stack)

## Environment Requirements

- **Node.js** v22+ (tested on v24.14.1)
- **MongoDB** v8.0+
- **pnpm** v10+ (used as package manager)

## Project Structure

```
.
├── backend/            # Node.js + Express + Mongoose API
│   └── src/
│       ├── config/     # Database connection
│       ├── controllers/# HTTP handlers
│       ├── middleware/ # Validation & error handling
│       ├── models/     # Mongoose schemas
│       ├── routes/     # API routes
│       └── services/   # Business logic
├── exercises/          # JavaScript & MongoDB exercise solutions
│   ├── js-exercises.js
│   └── mongodb-pipelines.js
├── frontend/           # React + Vite UI
│   └── src/
│       ├── components/ # Reusable UI components
│       └── hooks/      # Custom React hooks
├── resources/          # Original assessment assets (MongoDB dump)
│   └── database/
└── scripts/            # Helper exploration scripts
```

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start MongoDB & Restore Dump

Ensure MongoDB v8.0 is running locally on the default port (`27017`) or update `backend/src/config/database.js` accordingly.

Restore the provided dump:

```bash
mongorestore --db dev-interview resources/database/dev-interview
```

### 3. Start the Backend

```bash
pnpm dev:backend
```

The API will be available at `http://localhost:3001`.

### 4. Start the Frontend

```bash
pnpm dev:frontend
```

The UI will be available at `http://localhost:3000`.

> The Vite dev server proxies `/api` requests to the backend automatically.

## API Endpoints

### `GET /users/transactions`

Returns the balance per user (sum of completed transactions).

**Query Parameters:**
- `minBalance` (optional, number >= 0): Filter users with balance greater than or equal to this value.

**Example Response:**
```json
{
  "data": [
    { "userId": "...", "userName": "User 70", "userEmail": "user70@sample.com", "balance": 19107.84 }
  ],
  "count": 1
}
```

## Solutions Overview

### 1. JavaScript — Data Processing & Algorithms

**Exercise 1:** Implemented `calculateUserBalances()` using a single-pass `Map` to accumulate balances per user, then mapping to the desired output format and sorting descending.  
**Complexity:** O(n) time, O(u) space (u = unique users).

**Exercise 2:** Refactored `getTopUsers()` from O(n²) nested loops to a single O(n) pass using a `Map`, eliminating duplicate results naturally.

### 2. MongoDB — Aggregation Pipelines

**Exercise 1 (User Spending):** Joins `orders` → `orderItems` to calculate order totals (`quantity * price`), groups by user, filters `totalSpent > 500` for completed orders only, and sorts descending.

**Exercise 2 (Mismatched Transactions):** Identifies completed transactions whose `amount` does not match the computed order total from `orderItems`. Uses a tolerance of `0.01` to avoid floating-point false positives.

**Exercise 3 (Retried Orders):** Finds orders with multiple transactions where at least one initially failed. Returns the most recent transaction details and the current order status.

### 3. Backend — Node.js, Express, Mongoose

- **Layered architecture:** Controller → Service → Model
- **Input validation:** `Zod` schema for query parameters (`minBalance` must be >= 0)
- **Error handling:** Centralized middleware returning consistent JSON errors
- **Business logic decoupled** from routing via the service layer
- **Aggregation pipeline** executed directly in MongoDB for performance

### 4. Frontend — React

- **Single Source of Truth:** All filter/sort state lives in `App.jsx`
- **`useMemo`** for derived data (filtered + sorted list) to avoid unnecessary re-renders
- **`React.memo`** on child components (`Filters`, `UserList`)
- **Custom hook `useUsers`** encapsulates data fetching, loading, and error states
- **Debounced server filtering** via `minBalance` (triggers a new API call), with client-side name filtering and sorting for responsiveness

## Assumptions & Trade-offs

1. **MongoDB IDs:** The dump stores IDs as strings that MongoDB interprets as `ObjectId`. All `$lookup` stages rely on this implicit type matching.
2. **Transaction-Order Link:** Only ~1,550 of 1,850 transactions include an `orderId`. Exercises 2 and 3 in MongoDB only consider transactions that have this field.
3. **Order Amount Calculation:** Orders do not have a pre-computed total. The amount is always derived dynamically from `orderItems` (`quantity * price`).
4. **Currency & Rounding:** Balances are rounded to 2 decimal places. The mismatch detection in Exercise 2 allows a 0.01 tolerance to handle minor floating-point discrepancies.
5. **Proxy in Development:** The frontend Vite config proxies `/api` to the backend. In production, both would typically be served behind a reverse proxy or the frontend would point to an absolute API URL.

## Scripts

```bash
# Run JavaScript exercises
node exercises/js-exercises.js

# Run MongoDB aggregation exercises (requires running MongoDB)
node exercises/mongodb-pipelines.js

# Run backend
pnpm dev:backend

# Run frontend
pnpm dev:frontend
```

## Submission Notes

- All code is committed to this repository.
- The solution is intentionally kept simple and modular to demonstrate maintainability.
- No external UI libraries were used to keep bundle size minimal and focus on fundamentals.
