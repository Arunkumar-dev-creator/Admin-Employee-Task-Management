const jwt = require("jsonwebtoken");

// Verify JWT Token
const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// Admin Only
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }

  next();
};

// Employee Only
const requireEmployee = (req, res, next) => {
  if (!req.user || req.user.role !== "employee") {
    return res.status(403).json({
      success: false,
      message: "Employee access required",
    });
  }

  next();
};

module.exports = {
  authenticateToken,
  requireAdmin,
  requireEmployee,
};