const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createSale,
  getSales,
  getSaleById,
  updateSale,
  deleteSale,
  getRecentSales,
} = require("../controllers/salesController");

router.post("/", auth, createSale);
router.get("/", auth, getSales);
router.get("/recent", auth, getRecentSales);
router.get("/:id", auth, getSaleById);
router.put("/:id", auth, updateSale);
router.delete("/:id", auth, deleteSale);

module.exports = router;