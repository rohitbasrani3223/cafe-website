const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ["Momos", "Maggi", "Coffee", "Burger", "Patties", "Beverages", "Snacks"] },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
  image: { type: String, default: "" },
  isVeg: { type: Boolean, default: true },
  available: { type: Boolean, default: true },
  popular: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
}, { timestamps: true });

module.exports = mongoose.model("MenuItem", menuItemSchema);
