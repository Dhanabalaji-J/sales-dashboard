const Sale = require("../models/Sale");
const mongoose = require("mongoose");

// Shared, validated date filter for every dashboard aggregation.
const getDateMatch = (req) => {
  const { days, from, to } = req.query;
  const match = { user: new mongoose.Types.ObjectId(req.user.id) };

  if (from || to) {
    const start = from ? new Date(`${from}T00:00:00.000Z`) : null;
    const end = to ? new Date(`${to}T00:00:00.000Z`) : null;
    if ((start && Number.isNaN(start.getTime())) || (end && Number.isNaN(end.getTime()))) {
      const error = new Error("Invalid date range. Use YYYY-MM-DD.");
      error.status = 400;
      throw error;
    }
    if (start && end && start > end) {
      const error = new Error("Start date must be on or before end date.");
      error.status = 400;
      throw error;
    }
    match.orderDate = {};
    if (start) match.orderDate.$gte = start;
    if (end) {
      const exclusiveEnd = new Date(end);
      exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1);
      match.orderDate.$lt = exclusiveEnd;
    }
  } else if (days && days !== "all") {
    const parsedDays = Number(days);
    if (![7, 30, 90].includes(parsedDays)) {
      const error = new Error("Days must be 7, 30, 90, or all.");
      error.status = 400;
      throw error;
    }
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);
    start.setUTCDate(start.getUTCDate() - (parsedDays - 1));
    match.orderDate = { $gte: start };
  }
  return match;
};

const sendDashboardError = (res, error) => res.status(error.status || 500).json({ message: error.message });

// ==========================
// Total Revenue
// ==========================
const getTotalRevenue = async (req, res) => {
  try {
    const match = getDateMatch(req);

    const result = await Sale.aggregate([
      {
        $match: {
          ...match,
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
    const match = getDateMatch(req);

    const result = await Sale.aggregate([
      {
        $match: {
          ...match,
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
    const result = await Sale.aggregate([
      { $match: getDateMatch(req) },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total" },
          totalOrders: { $sum: 1 },
        },
      },
    ]);

    const totalRevenue = result[0]?.totalRevenue || 0;
    const totalOrders = result[0]?.totalOrders || 0;
    res.status(200).json({
      totalRevenue,
      totalOrders,
      averageOrderValue: totalOrders ? totalRevenue / totalOrders : 0,
    });
  } catch (error) {
    sendDashboardError(res, error);
  }
};

;