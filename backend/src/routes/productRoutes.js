const express = require("express");

const {
  createProduct,
  getProducts,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createProduct
);

router.get("/", getProducts);

module.exports = router;
