# 💰 Finance Data Processing Backend

## 📌 Problem Statement

The goal of this project is to build a backend system for managing financial transactions with **secure authentication** and **role-based access control**.

The system should allow users to:

* Register and login securely
* Manage financial transactions
* View summarized financial data
* Restrict access based on user roles

---

## 🎯 Objective

To design and implement a scalable backend that ensures:

* Secure user authentication using JWT
* Role-based authorization (Admin, Viewer, Analyst)
* Accurate financial data aggregation
* Clean and maintainable project structure

---

## 🛠️ Tech Stack

* **Node.js** – Backend runtime
* **Express.js** – API framework
* **MongoDB** – Database
* **Mongoose** – ODM for MongoDB
* **JWT (jsonwebtoken)** – Authentication
* **bcryptjs** – Password hashing

---

## 🏗️ Project Architecture

```
finance-backend/
│
├── controllers/       # Business logic
├── models/            # Database schemas
├── routes/            # API routes
├── middleware/        # Auth & role middleware
├── config/            # Database connection
│
├── app.js             # Entry point
├── package.json
├── .env.example       # Environment variables template
├── finance-backend.postman_collection.json
├── README.md
```

---

## 🔐 Authentication & Authorization

### Authentication

* Implemented using **JWT**
* Token is generated at login
* Token must be passed in headers:

```
Authorization: Bearer <token>
```

---

### Authorization (Role-Based Access)

| Role    | Permissions                 |
| ------- | --------------------------- |
| Admin   | Full access (Create + View) |
| Viewer  | Read-only access            |
| Analyst | Read-only access            |

---

## 🚀 Features

* User Registration & Login
* Secure password hashing
* JWT-based authentication
* Role-based access control
* Transaction management
* Financial dashboard (income, expense, balance)
* Category-wise aggregation

---

## ⚙️ Setup Instructions (VERY IMPORTANT)

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd finance-backend
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env` file

Create a file named `.env` in the root directory:

```env
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=mysecretkey
PORT=5000
```

> ⚠️ Note: Make sure MongoDB is running locally OR use MongoDB Atlas.

---

### 4️⃣ Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 🧪 API Testing (Using Postman)

### 📦 Import Collection

Import file:

```
finance-backend.postman_collection.json
```

---

## 🔁 API Testing Flow (Follow This Order)

### 1️⃣ Register Users

* Register Admin
* Register Viewer
* Register Analyst

---

### 2️⃣ Login Users

* Login Admin → copy token
* Login Viewer → copy token
* Login Analyst → copy token

---

### 3️⃣ Set Token in Headers

```
Authorization: Bearer <token>
```

---

### 4️⃣ Test Role-Based Access

#### 👑 Admin

* Create Transaction ✅
* Get Transactions ✅
* Dashboard Summary ✅

#### 👀 Viewer

* Create Transaction ❌ (Access Denied)
* Get Transactions ✅
* Dashboard Summary ✅

#### 📊 Analyst

* Read-only access (same as viewer)

---

## 📊 Dashboard Logic

The dashboard calculates:

* Total Income
* Total Expense
* Net Balance
* Category-wise distribution

```
netBalance = totalIncome - totalExpense
```

---

## ⚠️ Edge Case Handling

* Invalid login credentials
* Missing token
* Invalid token
* Empty transaction data

---

## 🔒 Security Considerations

* Passwords are hashed using bcrypt
* JWT tokens are used for secure communication
* Sensitive data is stored in `.env`
* `.env` is excluded via `.gitignore`

---

## 📌 Important Notes for Evaluator

* Please create your own `.env` file using `.env.example`
* Run the server before testing APIs
* Use Postman collection for easy testing
* Tokens are generated dynamically during login

---

## 🎯 Conclusion

This project demonstrates:

* Strong backend fundamentals
* Secure authentication practices
* Role-based system design
* Clean architecture and modular coding

---

## 🙌 Author

Aryan Kumar
