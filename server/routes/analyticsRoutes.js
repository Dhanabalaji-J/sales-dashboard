const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  getAnalytics,
  getTopProducts,
  getCategoryRevenue,
} = require("../controllers/analyticsController");

router.get("/", auth, getAnalytics);

router.get("/top-products", auth, getTopProducts);

router.get(
  "/category-revenue",
  auth,
  getCategoryRevenue
);

module.exports = router;