const Sale = require("../models/Sale");

const mongoose = require("mongoose");

// ==========================
// Analytics Summary
// ==========================
const getAnalytics = async (req, res) => {
  try {
    const sales = await Sale.find({
      user: req.user.id,
    });

    const totalRevenue = sales.reduce(
      (sum, sale) => sum + sale.total,
      0
    );

    const totalOrders = sales.length;

    const averageOrder =
      totalOrders > 0
        ? totalRevenue / totalOrders
        : 0;

    res.json({
      totalRevenue,
      totalOrders,
      averageOrder,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ==========================
// Top Selling Products
// ==========================
const getTopProducts = async (req, res) => {
  try {

    const products = await Sale.aggregate([
      {
        $match: {
            user: new mongoose.Types.ObjectId(req.user.id),
        },
      },
      {
        $group: {
          _id: "$productName",
          totalRevenue: {
            $sum: "$total",
          },
          totalQuantity: {
            $sum: "$quantity",
          },
        },
      },
      {
        $sort: {
          totalRevenue: -1,
        },
      },
      {
        $limit: 5,
      },
    ]);

    res.json(products);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ==========================
// Revenue By Category
// ==========================
const getCategoryRevenue = async (req, res) => {
  try {

    console.log("Logged In User:", req.user.id);

    const allSales = await Sale.find({});
    console.log("Total Sales:", allSales.length);

    const userSales = await Sale.find({
      user: new mongoose.Types.ObjectId(req.user.id),
    });

    console.log("User Sales:", userSales);

    const categories = await Sale.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
        },
      },
      {
        $group: {
          _id: "$category",
          revenue: {
            $sum: "$total",
          },
        },
      },
      {
        $sort: {
          revenue: -1,
        },
      },
    ]);

    console.log("Categories:", categories);

    res.json(categories);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = {
  getAnalytics,
  getTopProducts,
  getCategoryRevenue,
};