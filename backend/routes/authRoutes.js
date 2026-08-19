const express = require("express");

const {
  adminLogin,
  employeeLogin,
} = require("../controllers/authController");

const router = express.Router();

// Admin Login
router.post("/admin/login", adminLogin);

// Employee Login
router.post("/employee/login", employeeLogin);

module.exports = router;