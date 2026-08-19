const express = require("express");

const {
  createTask,
  getAllTasks,
  getEmployeeTasks,
  updateTaskStatus,
} = require("../controllers/taskController");

const {
  authenticateToken,
  requireAdmin,
  requireEmployee,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// ADMIN - Create / Assign Task
// ========================================
router.post(
  "/",
  authenticateToken,
  requireAdmin,
  createTask
);

// ========================================
// ADMIN - Get All Tasks
// ========================================
router.get(
  "/",
  authenticateToken,
  requireAdmin,
  getAllTasks
);

// ========================================
// EMPLOYEE - Get Own Assigned Tasks
// ========================================
router.get(
  "/employee/:employeeId",
  authenticateToken,
  requireEmployee,
  getEmployeeTasks
);

// ========================================
// EMPLOYEE - Update Own Task Status
// ========================================
router.patch(
  "/:id/status",
  authenticateToken,
  requireEmployee,
  updateTaskStatus
);

module.exports = router;