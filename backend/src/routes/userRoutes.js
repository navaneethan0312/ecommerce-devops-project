const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  profile,
  adminDashboard,
} = require("../controllers/userController");

const router = express.Router();

router.get(
  "/profile",
  authMiddleware,
  profile
);

router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  adminDashboard
);

module.exports = router;
