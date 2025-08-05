const express = require("express");
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
  generatePDF
} = require("../controllers/transactionController");

const router = express.Router();

router.get("/", getTransactions);
router.post("/", addTransaction);
router.delete("/:id", deleteTransaction);
router.get("/statement/pdf", generatePDF);

module.exports = router;
