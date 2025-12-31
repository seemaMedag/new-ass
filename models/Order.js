const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: Number,   // MySQL user ID
    required: true,
  },
  productIds: {
    type: [String],
    required: true,
  },
  totalAmount: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Order", orderSchema);
