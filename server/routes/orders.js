const router = require("express").Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// In-memory orders fallback
let inMemoryOrders = [];

// POST create order (customer)
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch {
    // Fallback in-memory
    const order = { ...req.body, _id: "ORD-" + Math.random().toString(36).substr(2, 6).toUpperCase(), createdAt: new Date().toISOString(), status: req.body.status || "Received" };
    inMemoryOrders.push(order);
    res.status(201).json(order);
  }
});

// GET all orders (admin)
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders.length > 0 ? orders : inMemoryOrders);
  } catch {
    res.json(inMemoryOrders);
  }
});

// GET single order by ID (customer tracking)
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) return res.json(order);
    // fallback
    const mem = inMemoryOrders.find((o) => o._id === req.params.id);
    if (mem) return res.json(mem);
    res.status(404).json({ message: "Order not found" });
  } catch {
    const mem = inMemoryOrders.find((o) => o._id === req.params.id);
    if (mem) return res.json(mem);
    res.status(404).json({ message: "Order not found" });
  }
});

// PUT update order status (admin)
router.put("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (order) return res.json(order);
    // fallback
    inMemoryOrders = inMemoryOrders.map((o) => o._id === req.params.id ? { ...o, ...req.body } : o);
    const updated = inMemoryOrders.find((o) => o._id === req.params.id);
    res.json(updated || { message: "Updated" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE order
router.delete("/:id", auth, async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    inMemoryOrders = inMemoryOrders.filter((o) => o._id !== req.params.id);
    res.json({ message: "Order deleted" });
  } catch { res.status(500).json({ message: "Server error" }); }
});

module.exports = router;
