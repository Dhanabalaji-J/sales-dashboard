const mongoose = require("mongoose");
const Sale = require("../models/Sale");

// ==========================
// Create Sale
// ==========================
const createSale = async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "A valid sale payload is required" });
  }

  try {
    const {
      productName,
      category,
      region,
      quantity,
      price,
      orderDate,
    } = req.body;

    const parsedQuantity = Number(quantity);
    const parsedPrice = Number(price);

    if (
      typeof productName !== "string" ||
      !productName.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof region !== "string" ||
      !region.trim() ||
      !Number.isFinite(parsedQuantity) ||
      parsedQuantity < 1 ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0
    ) {
      return res.status(400).json({
        message: "Enter valid product details, a quantity of at least 1, and a non-negative price",
      });
    }

    const total = parsedQuantity * parsedPrice;

    const sale = await Sale.create({
      user: req.user.id,
      productName: productName.trim(),
      category: category.trim(),
      region: region.trim(),
      quantity: parsedQuantity,
      price: parsedPrice,
      total,
      orderDate,
    });

    res.status(201).json({
      message: "Sale created successfully",
      sale,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Get All Sales
// ==========================
const getSales = async (req, res) => {
  try {

    const sales = await Sale.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: sales.length,
      sales,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Get Sale By ID
// ==========================
const getSaleById = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid sale ID" });
  }

  try {

    const sale = await Sale.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!sale) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    res.status(200).json(sale);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Update Sale
// ==========================
const updateSale = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid sale ID" });
  }

  try {

    const {
      productName,
      category,
      region,
      quantity,
      price,
      orderDate,
    } = req.body;

    const parsedQuantity = Number(quantity);
    const parsedPrice = Number(price);

    if (
      typeof productName !== "string" ||
      !productName.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof region !== "string" ||
      !region.trim() ||
      !Number.isFinite(parsedQuantity) ||
      parsedQuantity < 1 ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0
    ) {
      return res.status(400).json({
        message: "Enter valid product details, a quantity of at least 1, and a non-negative price",
      });
    }

    const sale = await Sale.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!sale) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    sale.productName = productName.trim();
    sale.category = category.trim();
    sale.region = region.trim();
    sale.quantity = parsedQuantity;
    sale.price = parsedPrice;
    sale.total = parsedQuantity * parsedPrice;
    sale.orderDate = orderDate;

    await sale.save();

    res.status(200).json({
      message: "Sale updated successfully",
      sale,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Delete Sale
// ==========================
const deleteSale = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid sale ID" });
  }

  try {

    const sale = await Sale.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!sale) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    await sale.deleteOne();

    res.status(200).json({
      message: "Sale deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Recent Sales
// ==========================
const getRecentSales = async (req, res) => {
  try {

    const recentSales = await Sale.find({
      user: req.user.id,
    })
      .sort({
        createdAt: -1,
      })
      .limit(5);

    res.status(200).json(recentSales);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSale,
  getSales,
  getSaleById,
  updateSale,
  deleteSale,
  getRecentSales,
};