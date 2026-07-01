# 🥬 Jaiswal General Store — MERN Stack Grocery E-Commerce

A full-stack grocery e-commerce website built with **MongoDB, Express, React, Node.js** — dark glassmorphism UI, fully component-wise code.

---

## 🗂 Project Structure

```
grocery-store/
├── backend/               ← Node.js + Express API
│   ├── config/db.js       ← MongoDB connection
│   ├── models/            ← Mongoose schemas (User, Product, Order)
│   ├── controllers/       ← Business logic (auth, products, orders)
│   ├── middleware/        ← JWT auth guard, admin guard
│   ├── routes/            ← API route definitions
│   ├── seed/seed.js       ← Demo data (users + 17 products)
│   ├── .env               ← Environment variables
│   └── server.js          ← Entry point
│
└── frontend/              ← React app
    └── src/
        ├── App.js          ← All routes wired here
        ├── index.js        ← Entry point + providers
        ├── index.css       ← Global dark glassmorphism theme
        ├── context/        ← AuthContext, CartContext (global state)
        ├── utils/api.js    ← All Axios API calls in one place
        ├── components/
        │   ├── common/     ← ProductCard
        │   └── layout/     ← Navbar, Footer, AdminLayout, ProtectedRoute
        └── pages/
            ├── HomePage.js          ← Hero, categories, featured products
            ├── ProductsPage.js      ← Browse + search + filter
            ├── ProductDetailPage.js ← Single product
            ├── CartPage.js          ← Cart with qty controls
            ├── CheckoutPage.js      ← Shipping form + order placement
            ├── OrdersPage.js        ← My orders with status tracker
            ├── LoginPage.js
            ├── RegisterPage.js
            └── Admin/
                ├── AdminDashboard.js   ← Stats + recent orders + low stock
                ├── AdminProducts.js    ← List, toggle, delete products
                ├── AdminProductForm.js ← Add / Edit product (live preview)
                └── AdminOrders.js      ← All orders, update status
```

---

## ⚡ Quick Start

### 1. Prerequisites
- Node.js v18+
- MongoDB running locally (`mongod`)

### 2. Backend Setup
```bash
cd backend
npm install        # Edit .env if needed (MONGO_URI, JWT_SECRET)
npm run seed       # Seeds DB with demo users + 17 products
npm run dev        # Starts on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start          # Starts on http://localhost:3000
```

---

## 🔐 Demo Accounts

| Role  | Email                    | Password   |
|-------|--------------------------|------------|
| Admin | admin@grocery.com        | admin123   |
| User  | prashant@example.com     | user123    |

---

## 🌐 API Endpoints

### Auth
| Method | URL                  | Access  | Description      |
|--------|----------------------|---------|------------------|
| POST   | /api/auth/register   | Public  | Register user    |
| POST   | /api/auth/login      | Public  | Login            |
| GET    | /api/auth/profile    | Private | Get own profile  |

### Products
| Method | URL                  | Access  | Description         |
|--------|----------------------|---------|---------------------|
| GET    | /api/products        | Public  | List (search/filter)|
| GET    | /api/products/:id    | Public  | Single product      |
| POST   | /api/products        | Admin   | Create product      |
| PUT    | /api/products/:id    | Admin   | Update product      |
| DELETE | /api/products/:id    | Admin   | Delete product      |

### Orders
| Method | URL                     | Access  | Description        |
|--------|-------------------------|---------|--------------------|
| POST   | /api/orders             | Private | Place order        |
| GET    | /api/orders/my          | Private | My orders          |
| GET    | /api/orders             | Admin   | All orders         |
| PUT    | /api/orders/:id/status  | Admin   | Update status      |

---

## 🎨 Features

- **Dark glassmorphism UI** — backdrop blur, gradient orbs, neon green accents
- **JWT Authentication** — secure login/register, token stored in localStorage
- **Role-based access** — User routes & Admin routes protected separately
- **Cart** — persists in localStorage, qty controls, free delivery threshold
- **Search & Filter** — by category, name search, price sort
- **Order tracking** — visual step tracker (Pending → Delivered)
- **Admin Dashboard** — revenue stats, low stock alerts, order management
- **Live product preview** — while filling the Add/Edit product form
- **Seed data** — 17 real grocery products across 6 categories

---

## 🛠 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, React Router v6, Axios        |
| State     | Context API (Auth + Cart)               |
| Styling   | Pure CSS (glassmorphism, CSS variables) |
| Backend   | Node.js, Express.js                     |
| Database  | MongoDB + Mongoose                      |
| Auth      | JWT + bcryptjs                          |
| Toasts    | react-hot-toast                         |
