# Admin & Employee Task Management System - Frontend

A modern React.js frontend for managing employees and tasks through separate Admin and Employee dashboards.

## Project Overview

This frontend is developed using React.js and connects with a Node.js + Express.js backend API.

The system provides role-based access for:

- Admin
- Employee

Authentication and protected routes are implemented using JWT.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- React Router DOM
- Axios
- Bootstrap
- Vite
- JWT Authentication

## 👨‍💼 Admin Features

- Admin Login
- Admin Dashboard
- View Employees
- Approve Employees
- Reject Employees
- Assign Tasks
- View All Tasks
- Manage Employee Status
- Protected Admin Routes

## 👨‍💻 Employee Features

- Employee Registration
- Employee Login
- Employee Dashboard
- View Assigned Tasks
- Update Task Status
- Protected Employee Routes

## 🔐 Authentication

JWT-based authentication is used to protect Admin and Employee routes.

### Admin

Admin authentication token is stored in:

```text
localStorage