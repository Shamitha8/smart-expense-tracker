const express = require("express");

const router = express.Router();

const verifyToken =
require("../middleware/authMiddleware");

const {
  getInsights
} = require("../controllers/aiController");

router.get(
  "/insights",
  verifyToken,
  getInsights
);

module.exports = router;