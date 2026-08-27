# 🛍️ AuraCart - Full-Stack E-Commerce Web Application

A submission-ready, modern full-stack E-Commerce Web Application built with **React**, **Vite**, **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication**.

![AuraCart E-Commerce](https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Key Features

### 🛍️ Public Product Catalog & Discovery
- **Live Search & Filter**: Real-time product search by keyword, category filtering (*Electronics, Fashion, Home & Kitchen*), and price/rating sorting.
- **Product Details Modal**: Rich product modal preview with stock counters, review ratings, specifications, and quantity controls.

### 🛒 Cart & Seamless Checkout
- **Cart Management**: Add products, adjust quantities dynamically, remove items, and view line subtotal.
- **Persistent Cart**: Cart items persist across sessions using `localStorage`.
- **Checkout Process**: Complete shipping address entry, order total breakdown, and mock payment method selection.

### 🔐 User Registration, Login & Role Authorization
- **JWT Authentication**: Secure token-based user authentication stored in HTTP/localStorage headers.
- **Role-Based Control**: User roles (`admin` and `user`) enforcing API endpoint & UI route protections.
- **One-Click Demo Accounts**: Instant evaluation buttons on the sign-in modal for quick testing.

### 📦 Customer Order History & Real-Time Tracking
- **Order History**: Customers can view past purchases, ordered items, total prices, and shipping addresses.
- **Live Status Timeline**: Visual progress tracker showing order status (*Pending ➔ Confirmed ➔ Processing ➔ Shipped ➔ Out for Delivery ➔ Delivered*).

### 👑 Admin Control Panel
- **Analytics Overview**: High-level stats cards for Total Revenue, Total Orders Count, Active Catalog Items, and Low Stock Warnings.
- **Product CRUD**: Add new products with custom image URLs, edit pricing/stock, and delete catalog items.
- **Order Management & Status Control**: View all customer orders and change order status via live dropdown selector with instant backend synchronization.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Custom Glassmorphism CSS Architecture, Lucide React Icons
- **Backend**: Node.js, Express.js REST API
- **Database**: MongoDB (via Mongoose) + Automatic In-Memory Fallback Store (runs out-of-the-box even without MongoDB running!)
- **Authentication**: JsonWebToken (JWT) & Bcryptjs password hashing
- **Development**: Concurrently, Nodemon, Dotenv

---

## 📂 Project Structure

```
ecommerce-app/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── OrderStatusTimeline.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductDetailModal.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── CartContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   └── OrdersPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── inMemoryStore.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── seedController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── seedRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── package.json
└── README.md
```

---

## 🔑 Demo Evaluation Credentials

Use the quick-login buttons on the Sign In modal or use the credentials below:

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@store.com` | `admin123` | Full Admin Dashboard, Product CRUD, Status Updates |
| **Customer** | `user@store.com` | `user123` | Product Shopping, Cart, Checkout, Order Tracking |

---

## ⚡ Quick Start & Setup

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### 1. Install Dependencies
Run the master installer script from the root folder to install packages for root, server, and client:

```bash
npm run install:all
```

### 2. Start Application in Development Mode
Run both frontend and backend concurrently:

```bash
npm run dev
```

- **Frontend Client**: Runs at `http://localhost:3000`
- **Backend API**: Runs at `http://localhost:5000`

---

## 🔌 REST API Specification

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate user & retrieve JWT token
- `GET /api/auth/me` - Fetch authenticated user profile

### Products (`/api/products`)
- `GET /api/products` - Get all products (supports `search`, `category`, `sort`, `minPrice`, `maxPrice`)
- `GET /api/products/:id` - Get single product details
- `POST /api/products` - *(Admin)* Create a new product
- `PUT /api/products/:id` - *(Admin)* Edit product details
- `DELETE /api/products/:id` - *(Admin)* Delete a product

### Orders (`/api/orders`)
- `POST /api/orders` - Create a new order
- `GET /api/orders/myorders` - Fetch logged-in user's order history
- `GET /api/orders/:id` - Fetch order details by ID
- `GET /api/orders` - *(Admin)* Fetch all orders across all users
- `PUT /api/orders/:id/status` - *(Admin)* Update order delivery status

### Data Seeding (`/api/seed`)
- `POST /api/seed` - Populate initial sample products, admin account, and demo customer account

---

## 📄 License
This project is open-source and submission ready.
