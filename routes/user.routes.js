const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const roleCheck = require("../middleware/roleCheck");
const {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
} = require("../controllers/user.controller");

// all routes are admin only
router.get("/", protect, roleCheck("admin"), getAllUsers);
router.patch("/:id/role", protect, roleCheck("admin"), updateUserRole);
router.patch("/:id/status", protect, roleCheck("admin"), updateUserStatus);

module.exports = router;