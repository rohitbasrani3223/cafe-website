const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true, min: 1 },
});

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ["Received", "Preparing", "Ready", "Completed", "Rejected", "Out for Delivery"],
    default: "Received",
  },
  deliveryType: { type: String, enum: ["pickup", "dine-in", "delivery"], default: "pickup" },
  tableNo: { type: String, default: "" },
  address: { type: String, default: "" },
  landmark: { type: String, default: "" },
  notes: { type: String, default: "" },
  payment: { type: String, enum: ["cash", "upi", "online"], default: "cash" },
  paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
