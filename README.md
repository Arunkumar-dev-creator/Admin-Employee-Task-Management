# Admin & Employee Task Management System

A full-stack MERN application for managing employees, approving employee accounts, assigning tasks, and tracking task progress through separate Admin and Employee dashboards.

## 🚀 Project Overview

The **Admin & Employee Task Management System** is a role-based task management application built using the MERN stack.

The application provides two user roles:

- **Admin**
- **Employee**

Admins can manage employees and assign tasks, while approved employees can view and update their assigned tasks.

---

## ✨ Features

### 👨‍💼 Admin Features

- Admin Login
- Admin Dashboard
- View All Employees
- Approve Employee Registration
- Reject Employee Registration
- Activate / Deactivate Employees
- Assign Tasks to Employees
- View All Tasks
- Track Task Status

### 👨‍💻 Employee Features

- Employee Registration
- Employee Login
- Login only after Admin Approval
- Employee Dashboard
- View Assigned Tasks
- Update Task Status
- Protected Employee Routes

### Authentication & Security

- JWT Authentication
- Role-Based Authorization
- Protected API Routes
- Protected Frontend Routes
- Password Hashing using bcryptjs
- Environment Variables
- Admin / Employee Access Control

---

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript ES6+
- React Router DOM
- Axios
- Bootstrap
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv

### Tools

- Git
- GitHub
- VS Code
- Postman

---

## 📁 Project Structure

```text
Admin-Employee-Task-Management/
│
├── backend/
│   │
│   ├── config/
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Employee.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── EmployeeLogin.jsx
│   │   │   ├── EmployeeRegister.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md