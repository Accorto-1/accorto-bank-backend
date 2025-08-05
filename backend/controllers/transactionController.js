const Transaction = require("../models/Transaction");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

exports.getTransactions = async (req, res) => {
  try {
    const txns = await Transaction.find().sort({ date: -1 });
    res.json(txns);
  } catch {
    res.status(500).json({ message: "Failed to fetch transactions." });
  }
};

exports.addTransaction = async (req, res) => {
  try {
    const txn = new Transaction(req.body);
    const saved = await txn.save();
    res.status(201).json(saved);
  } catch {
    res.status(500).json({ message: "Failed to add transaction." });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction deleted." });
  } catch {
    res.status(500).json({ message: "Failed to delete transaction." });
  }
};

exports.generatePDF = async (req, res) => {
  try {
    const txns = await Transaction.find().sort({ date: -1 });

    const doc = new PDFDocument();
    const filePath = path.join(__dirname, "../public/statement.pdf");
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(20).text("Accorto Bank Statement", { align: "center" });
    doc.moveDown();

    txns.forEach(txn => {
      doc
        .fontSize(12)
        .text(
          `${txn.date.toLocaleDateString("en-GB")} | ${txn.type.toUpperCase()} | ₹${txn.amount} | ${txn.method} | ${txn.description || "-"}`
        );
    });

    doc.end();

    setTimeout(() => {
      res.download(filePath, "statement.pdf");
    }, 500);
  } catch {
    res.status(500).json({ message: "Failed to generate PDF." });
  }
};
