const Sale = require("../models/Sale");
const mongoose = require("mongoose");

// ==========================
// Total Revenue
// ==========================
const getTotalRevenue = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const result = await Sale.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$total",
          },
        },
      },
    ]);

    res.status(200).json({
      totalRevenue: result.length ? result[0].totalRevenue : 0,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Total Orders
// ==========================
const getTotalOrders = async (req, res) => {
  try {
    const totalOrders = await Sale.countDocuments({
      user: req.user.id,
    });

    res.status(200).json({
      totalOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Average Order Value
// ==========================
const getAverageOrderValue = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const result = await Sale.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$total",
          },
          totalOrders: {
            $sum: 1,
          },
        },
      },
    ]);

    const averageOrderValue =
      result.length > 0
        ? result[0].totalRevenue / result[0].totalOrders
        : 0;

    res.status(200).json({
      averageOrderValue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Dashboard Summary
// ==========================
const getDashboardSummary = async (req, res) => {
  try {
    console.log("Logged in user:", req.user);

    const sales = await Sale.find();
    console.log("All Sales:", sales);

    const mySales = await Sale.find({
      user: req.user.id,
    });

    console.log("My Sales:", mySales);

    const result = await Sale.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total" },
          totalOrders: { $sum: 1 },
        },
      },
    ]);

    console.log("Aggregation:", result);

    res.json({
      totalRevenue: result[0]?.totalRevenue || 0,
      totalOrders: result[0]?.totalOrders || 0,
      averageOrderValue: result.length
        ? result[0].totalRevenue / result[0].totalOrders
        : 0,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

// ==========================
// Sales By Category
// ==========================
const getSalesByCategory = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const categorySales = await Sale.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: "$category",
          totalSales: {
            $sum: "$total",
          },
          totalOrders: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          totalSales: -1,
        },
      },
    ]);

    res.status(200).json(categorySales);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Sales By Region
// ==========================
const getSalesByRegion = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const regionSales = await Sale.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: "$region",
          totalSales: {
            $sum: "$total",
          },
          totalOrders: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          totalSales: -1,
        },
      },
    ]);

    res.status(200).json(regionSales);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Monthly Sales
// ==========================
const getMonthlySales = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const monthlySales = await Sale.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: {
            year: {
              $year: "$orderDate",
            },
            month: {
              $month: "$orderDate",
            },
          },
          totalSales: {
            $sum: "$total",
          },
          totalOrders: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    res.status(200).json(monthlySales);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getTotalRevenue,
  getTotalOrders,
  getAverageOrderValue,
  getDashboardSummary,
  getSalesByCategory,
  getSalesByRegion,
  getMonthlySales,
};