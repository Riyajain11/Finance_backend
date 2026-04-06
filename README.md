# Finance Dashboard Backend

A RESTful backend API for a finance dashboard system built with Node.js, Express, and MongoDB. The system supports financial record management, role-based access control, and dashboard analytics.

## Tech Stack

**Runtime**: Node.js
**Framework**: Express.js
**Database**: MongoDB Atlas
**Authentication**: JWT (JSON Web Tokens)
**Password Hashing**: bcryptjs
**Validation**: express-validator

## Project Structure

finance-backend/
├── config/
│   └── db.js
├── middleware/
│   ├── auth.js
│   └── roleCheck.js
├── models/
│   ├── User.js
│   └── Transaction.js
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── transaction.controller.js
│   └── dashboard.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── transaction.routes.js
│   └── dashboard.routes.js
├── .env
├── server.js
└── README.md

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Installation

1. Clone the repository
  git clone <your-repo-url>
  cd finance-backend

2. Install dependencies
   npm install

3. Create a `.env` file in the root folder
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret_key

4. Start the server
   npm run dev

Server will run on `http://localhost:5000`

---

## Roles and Permissions

| Action | Viewer | Analyst | Admin |
|--------|--------|---------|-------|
| View transactions | Yes | Yes | Yes |
| Create transaction | No | Yes | Yes |
| Update transaction | No | No | Yes |
| Delete transaction | No | No | Yes |
| View dashboard summary | Yes | Yes | Yes |
| View recent activity | Yes | Yes | Yes |
| View category wise data | No | Yes | Yes |
| View monthly trends | No | Yes | Yes |
| Manage users | No | No | Yes |

---

## API Reference

### Auth Routes

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Login and get token |
| GET | /api/auth/me | Private | Get logged in user |

#### Register

POST /api/auth/register
Body:
{
"name": "John Doe",
"email": "john@example.com",
"password": "123456",
"role": "viewer"
}

#### Login

POST /api/auth/login
Body:
{
"email": "john@example.com",
"password": "123456"
}

---

### User Routes (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/users | Admin | Get all users |
| PATCH | /api/users/:id/role | Admin | Update user role |
| PATCH | /api/users/:id/status | Admin | Activate or deactivate user |

#### Update User Role

PATCH /api/users/:id/role
Body:
{
"role": "analyst"
}


#### Update User Status

PATCH /api/users/:id/status
Body:
{
"isActive": false
}

---

### Transaction Routes

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/transactions | All roles | Get all transactions |
| GET | /api/transactions/:id | All roles | Get single transaction |
| POST | /api/transactions | Analyst, Admin | Create transaction |
| PUT | /api/transactions/:id | Admin | Update transaction |
| DELETE | /api/transactions/:id | Admin | Soft delete transaction |

#### Create Transaction

POST /api/transactions
Body:
{
"amount": 50000,
"type": "income",
"category": "Salary",
"date": "2024-03-01",
"notes": "March salary"
}

#### Filter Transactions

GET /api/transactions?type=income&category=Salary&startDate=2024-01-01&endDate=2024-03-31&page=1&limit=10

---

### Dashboard Routes

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/dashboard/summary | All roles | Total income, expenses, net balance |
| GET | /api/dashboard/recent | All roles | Last 10 transactions |
| GET | /api/dashboard/category-wise | Analyst, Admin | Totals grouped by category |
| GET | /api/dashboard/monthly-trends | Analyst, Admin | Month by month breakdown |

---

## Authentication

All protected routes require a Bearer token in the Authorization header:

Authorization: Bearer <your_token_here>

---

## Error Handling

The API returns appropriate HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request or validation error |
| 401 | Not authorized, token missing or invalid |
| 403 | Forbidden, insufficient role |
| 404 | Resource not found |
| 500 | Server error |

---

## Assumptions Made

- The first admin user is created via the register API by passing role as admin. In a production system this would be handled differently.
- Deleted transactions are soft deleted meaning they are marked as isDeleted true in the database but not actually removed. This preserves data integrity.
- JWT tokens expire after 7 days.
- Pagination is applied on the transactions list with a default of 10 records per page.
- An admin cannot change their own role or deactivate their own account to prevent accidental lockout.

---

## Optional Features Implemented

- JWT Authentication
- Pagination on transaction listing
- Soft delete on transactions
- Input validation on all routes
- Proper error messages and status codes

