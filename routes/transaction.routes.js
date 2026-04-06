const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const protect = require("../middleware/auth");
const roleCheck = require("../middleware/roleCheck");
const {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transaction.controller");

// all fields required for create
const createValidation = [
  body("amount").isNumeric().withMessage("Amount must be a number"),
  body("type").isIn(["income", "expense"]).withMessage("Type must be income or expense"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("date").optional().isISO8601().withMessage("Please enter a valid date"),
];

// all fields optional for update — only validate if field is actually sent
const updateValidation = [
  body("amount").optional().isNumeric().withMessage("Amount must be a number"),
  body("type").optional().isIn(["income", "expense"]).withMessage("Type must be income or expense"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty"),
  body("date").optional().isISO8601().withMessage("Please enter a valid date"),
];

router.get("/", protect, roleCheck("viewer", "analyst", "admin"), getTransactions);
router.get("/:id", protect, roleCheck("viewer", "analyst", "admin"), getTransactionById);
router.post("/", protect, roleCheck("analyst", "admin"), createValidation, createTransaction);
router.put("/:id", protect, roleCheck("admin"), updateValidation, updateTransaction);
router.delete("/:id", protect, roleCheck("admin"), deleteTransaction);

module.exports = router;