const express = require("express");

const {
  placeOrder,
  orderHistory,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/place",
  authMiddleware,
  placeOrder
);

router.get(
  "/history",
  authMiddleware,
  orderHistory
);

module.exports = router;
