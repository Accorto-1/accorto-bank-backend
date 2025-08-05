const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Transaction = require("../models/Transaction");

const seedTransactions = async () => {
  await connectDB();
  await Transaction.deleteMany();

  const transactions = [
    { type: "credit", method: "UPI", amount: 10, description: "Demo Credit" },
    { type: "debit", method: "UPI", amount: 5, description: "Demo Debit" }
  ];

  await Transaction.insertMany(transactions);
  console.log("Transactions seeded.");
  process.exit();
};

seedTransactions();
