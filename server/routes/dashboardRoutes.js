const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    getTotalRevenue,
    getTotalOrders,
    getAverageOrderValue,
    getDashboardSummary,
    getSalesByCategory,
    getSalesByRegion,
    getMonthlySales,
} = require("../controllers/dashboardController");

// Total Revenue
router.get("/revenue", auth, getTotalRevenue);

// Total Orders
router.get("/orders", auth, getTotalOrders);

// Average Order Value (AOV)
router.get("/aov", auth, getAverageOrderValue);

// Dashboard Summary
router.get("/summary", auth, getDashboardSummary);

// Sales by Category
router.get("/category", auth, getSalesByCategory);

// Sales by Region
router.get("/region", auth, getSalesByRegion);

// Monthly Sales
router.get("/monthly", auth, getMonthlySales);

module.exports = router;