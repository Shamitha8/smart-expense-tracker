const express = require("express");

const router = express.Router();

const verifyToken =
require("../middleware/authMiddleware");

const {
  setBudget,
  getBudget
} = require("../controllers/budgetController");
router.post(
  "/",
  verifyToken,
  setBudget
);
router.get(
  "/",
  verifyToken,
  getBudget
);

module.exports = router;