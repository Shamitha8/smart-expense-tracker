const express = require("express");

const router = express.Router();

const verifyToken =
require("../middleware/authMiddleware");

const {
  setBudget
} = require("../controllers/budgetController");

router.post(
  "/",
  verifyToken,
  setBudget
);

module.exports = router;