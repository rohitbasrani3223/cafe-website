const router = require("express").Router();
const MenuItem = require("../models/MenuItem");
const auth = require("../middleware/auth");

// Fallback in-memory menu (if no DB)
const fallbackMenu = [
  { id: 1, name: "Steam Momos", category: "Momos", price: 90, isVeg: true, available: true, popular: true, rating: 4.8, description: "Fresh steamed dumplings" },
  { id: 2, name: "Fried Momos", category: "Momos", price: 100, isVeg: true, available: true, popular: true, rating: 4.7, description: "Crispy fried dumplings" },
  { id: 3, name: "Creamy Cold Coffee", category: "Coffee", price: 70, isVeg: true, available: true, popular: true, rating: 4.9, description: "Chilled coffee with cream" },
  { id: 4, name: "Cheese Burger", category: "Burger", price: 85, isVeg: true, available: true, popular: true, rating: 4.6, description: "Loaded cheese burger" },
  { id: 5, name: "Classic Maggi", category: "Maggi", price: 60, isVeg: true, available: true, popular: true, rating: 4.5, description: "Classic Maggi noodles" },
];

// GET all menu items (public)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { available: true };
    if (category && category !== "All") filter.category = category;
    const items = await MenuItem.find(filter).sort({ popular: -1, rating: -1 });
    res.json(items.length > 0 ? items : fallbackMenu);
  } catch {
    res.json(fallbackMenu);
  }
});

// GET single item
router.get("/:id", async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// POST add item (admin)
router.post("/", auth, async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// PUT update item (admin)
router.put("/:id", auth, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// DELETE item (admin)
router.delete("/:id", auth, async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted successfully" });
  } catch { res.status(500).json({ message: "Server error" }); }
});

module.exports = router;
