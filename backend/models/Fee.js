const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  semester: String,

  totalFee: {
    type: Number,
    required: true
  },

  paidAmount: {
    type: Number,
    default: 0
  },

  remainingAmount: Number,

  status: {
    type: String,
    enum: ["pending", "partial", "paid"],
    default: "pending"
  }
});

module.exports = mongoose.model("Fee", feeSchema);