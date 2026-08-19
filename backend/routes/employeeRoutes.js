const express = require("express");

const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  approveEmployee,
  rejectEmployee,
} = require("../controllers/employeeController");

const {
  authenticateToken,
  requireAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Employee Registration - Public
router.post("/", createEmployee);

// Admin - View Employees
router.get(
  "/",
  authenticateToken,
  requireAdmin,
  getEmployees
);

// Admin - View Single Employee
router.get(
  "/:id",
  authenticateToken,
  requireAdmin,
  getEmployeeById
);

// Admin - Update Employee
router.put(
  "/:id",
  authenticateToken,
  requireAdmin,
  updateEmployee
);

// Admin - Delete Employee
router.delete(
  "/:id",
  authenticateToken,
  requireAdmin,
  deleteEmployee
);

// Admin - Approve Employee
router.patch(
  "/:id/approve",
  authenticateToken,
  requireAdmin,
  approveEmployee
);

// Admin - Reject Employee
router.patch(
  "/:id/reject",
  authenticateToken,
  requireAdmin,
  rejectEmployee
);

module.exports = router;