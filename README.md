
# 🍽 Restaurant Admin Dashboard  
**Eatoes – Intern Technical Assessment**

## 🧠 Project Overview
This project is a full-stack Restaurant Admin & POS (Point of Sale) system that allows restaurant staff to manage menu items, take customer orders, process cash payments, and track order completion.

The application is designed to reflect real-world restaurant workflows and satisfies all requirements provided in the assessment PDF.

---

## 🏗 Architecture
Frontend (React)  
⬇ REST APIs  
Backend (Node.js + Express)  
⬇  
MongoDB  

---

## 🔄 Working Procedure (End-to-End)

### 1️⃣ Menu Management (Admin)
- Admin views all menu items
- Search implemented with 300ms debouncing
- Items can be marked Available / Unavailable
- Unavailable items are shown as **Out of Stock**
- Availability updates instantly using optimistic UI

### 2️⃣ Order Booking (POS – Cash Only)
- Waiter opens **New Order** page
- Only available items are clickable
- Out-of-stock items cannot be added
- Items added to cart with quantity handling
- Total bill calculated dynamically
- Payment mode is **CASH only**
- Order placed and saved to database

### 3️⃣ Orders Dashboard
- Admin views all orders
- Each order displays:
  - Order number
  - Status
  - Item names, quantities, and prices
  - Total amount
- Orders can be marked as **Delivered**

### 4️⃣ Reports (Bonus)
- MongoDB aggregation used to calculate top-selling items
- Shows most sold menu items

---

## 🚀 Features
- Menu CRUD with availability toggle
- Order booking with cart
- Cash payment flow
- Orders dashboard with item details
- Out-of-stock handling
- MongoDB aggregation pipeline

---

## 🧠 Tech Stack
Frontend: React 18, Axios  
Backend: Node.js, Express  
Database: MongoDB  
Styling: Custom CSS  

---

## 🛠 Setup Instructions

### Backend
```
cd backend
npm install
cp .env.example .env
npm run seed
npm start
```

### Frontend
```
cd frontend
npm install
cp .env.example .env
npm start
```

---

## 🔗 API Endpoints

### Menu
- GET /api/menu
- GET /api/menu/search?q=
- PATCH /api/menu/:id/availability

### Orders
- GET /api/orders
- POST /api/orders
- PATCH /api/orders/:id/status

### Reports
- GET /api/reports/top-selling-items

---

## 📌 Notes
- node_modules are excluded intentionally
- .env files replaced with .env.example
- Fully submission and interview ready

---

## 👤 Author
Kavya Prathipati
