const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const roleCheck = require("../middleware/roleCheck");
const {
  getSummary,
  getCategoryWise,
  getMonthlyTrends,
  getRecentActivity,
} = require("../controllers/dashboard.controller");

// viewers can see summary and recent activity
router.get("/summary", protect, roleCheck("viewer", "analyst", "admin"), getSummary);
router.get("/recent", protect, roleCheck("viewer", "analyst", "admin"), getRecentActivity);

// only analyst and admin can see detailed insights
router.get("/category-wise", protect, roleCheck("analyst", "admin"), getCategoryWise);
router.get("/monthly-trends", protect, roleCheck("analyst", "admin"), getMonthlyTrends);

module.exports = router;