"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { menuData } from "@/data/menu";

const STATUS_COLORS = {
  Received: "status-received",
  Preparing: "status-preparing",
  Ready: "status-ready",
  "Out for Delivery": "status-ready", // reusing ready color or similar
  Completed: "status-completed",
};

const NAV_ITEMS = [
  { id: "dashboard", icon: "fa-gauge", label: "Dashboard" },
  { id: "orders", icon: "fa-receipt", label: "Orders" },
  { id: "menu", icon: "fa-utensils", label: "Menu" },
  { id: "analytics", icon: "fa-chart-line", label: "Analytics" },
];

const demoOrders = [
  { _id: "ORD-001", customerName: "Rahul Sharma", phone: "9999999999", items: [{ name: "Steam Momos", qty: 2, price: 90 }, { name: "Cold Coffee", qty: 1, price: 70 }], total: 250, status: "Preparing", deliveryType: "pickup", createdAt: new Date().toISOString() },
  { _id: "ORD-002", customerName: "Priya Singh", phone: "8888888888", items: [{ name: "Cheese Burger", qty: 1, price: 85 }, { name: "Mango Shake", qty: 1, price: 60 }], total: 154, status: "Ready", deliveryType: "dine-in", createdAt: new Date(Date.now() - 3600000).toISOString() },
  { _id: "ORD-003", customerName: "Amit Verma", phone: "7777777777", items: [{ name: "Classic Maggi", qty: 2, price: 60 }], total: 126, status: "Received", deliveryType: "pickup", createdAt: new Date(Date.now() - 7200000).toISOString() },
  { _id: "ORD-004", customerName: "Neha Patel", phone: "6666666666", items: [{ name: "Tandoori Momos", qty: 3, price: 120 }], total: 378, status: "Completed", deliveryType: "dine-in", createdAt: new Date(Date.now() - 10800000).toISOString() },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [orders, setOrders] = useState(demoOrders);
  const [menuItems, setMenuItems] = useState(menuData);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editItem, setEditItem] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "Momos", price: "", description: "", isVeg: true, available: true });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) { router.push("/admin/login"); return; }
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await fetch("http://localhost:5000/api/orders", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) { const data = await res.json(); setOrders(data); }
    } catch { /* use demo orders */ }
  };

  const updateOrderStatus = async (id, status) => {
    setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
    try {
      const token = localStorage.getItem("adminToken");
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
    } catch {}
    toast.success(`Order ${id} → ${status}`);
  };

  const toggleItemAvailability = (id) => {
    setMenuItems((prev) => prev.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
    toast.success("Availability updated!");
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    router.push("/admin/login");
  };

  // Stats
  const totalRevenue = orders.filter(o => o.status === "Completed").reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "Received" || o.status === "Preparing").length;
  const todayOrders = orders.length;

  const stats = [
    { label: "Today's Orders", value: todayOrders, icon: "📋", color: "from-blue-500/20 to-blue-600/10", border: "border-blue-500/20" },
    { label: "Revenue", value: `₹${totalRevenue}`, icon: "💰", color: "from-green-500/20 to-green-600/10", border: "border-green-500/20" },
    { label: "Pending", value: pendingOrders, icon: "⏳", color: "from-yellow-500/20 to-yellow-600/10", border: "border-yellow-500/20" },
    { label: "Menu Items", value: menuItems.length, icon: "🍽️", color: "from-orange-500/20 to-orange-600/10", border: "border-orange-500/20" },
  ];

  return (
    <div className="flex min-h-screen bg-background" style={{ paddingTop: 0 }}>
      {/* Sidebar */}
      <aside className={`admin-sidebar transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"}`} style={{ width: sidebarOpen ? 260 : 64 }}>
        <div className="p-4 border-b border-white/06 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black flex-shrink-0">S</div>
          {sidebarOpen && <span className="font-bold text-sm truncate">Shakti Admin</span>}
        </div>

        <nav className="p-2 mt-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl mb-1 transition-all text-left ${
                activeSection === item.id ? "bg-orange-500/15 text-orange-400 border border-orange-500/20" : "text-gray-500 hover:text-white hover:bg-white/05"
              }`}
            >
              <i className={`fa-solid ${item.icon} text-sm w-4 flex-shrink-0`}></i>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-0 right-0 px-2">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all">
            <i className="fa-solid fa-right-from-bracket text-sm w-4 flex-shrink-0"></i>
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto" style={{ marginLeft: sidebarOpen ? 260 : 64 }}>
        {/* Top Bar */}
        <div className="glass border-b border-white/06 px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-8 h-8 rounded-lg glass-light flex items-center justify-center hover:bg-white/10 transition-all">
              <i className={`fa-solid fa-${sidebarOpen ? "chevron-left" : "bars"} text-xs`}></i>
            </button>
            <h1 className="font-bold capitalize">{activeSection}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">Admin</span>
          </div>
        </div>

        <div className="p-6">
          {/* ---- DASHBOARD ---- */}
          {activeSection === "dashboard" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`stat-card bg-gradient-to-br ${s.color} border ${s.border}`}
                  >
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="text-2xl font-black">{s.value}</div>
                    <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="glass rounded-2xl p-6">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-bold text-lg">Recent Orders</h3>
                  <button onClick={() => setActiveSection("orders")} className="text-orange-400 text-sm hover:text-orange-300">View All →</button>
                </div>
                <div className="space-y-3">
                  {orders.slice(0, 4).map((order) => (
                    <div key={order._id} className="flex items-center gap-4 p-3 glass-light rounded-xl">
                      <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400 font-bold text-sm flex-shrink-0">
                        {order.customerName?.[0] || "?"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{order.customerName}</p>
                        <p className="text-xs text-gray-400">{order.items?.length} items · ₹{order.total}</p>
                      </div>
                      <span className={`status-badge ${STATUS_COLORS[order.status] || "status-received"} text-xs`}>{order.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Items */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-5">Top Menu Items</h3>
                <div className="space-y-3">
                  {menuItems.filter(i => i.popular).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 glass-light rounded-xl">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-orange-400 font-bold text-sm">₹{item.price}</p>
                        <div className="flex items-center gap-1 justify-end">
                          <i className="fa-solid fa-star text-yellow-400 text-xs"></i>
                          <span className="text-xs text-gray-400">{item.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ---- ORDERS ---- */}
          {activeSection === "orders" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-gray-400 text-sm">{orders.length} total orders</p>
                <button onClick={fetchOrders} className="btn-ghost text-xs flex items-center gap-2">
                  <i className="fa-solid fa-rotate-right"></i> Refresh
                </button>
              </div>

              {orders.map((order, i) => (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-2xl p-5"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold">{order.customerName}</p>
                            <span className={`status-badge ${STATUS_COLORS[order.status] || "status-received"} text-xs`}>{order.status}</span>
                          </div>
                          <p className="text-sm text-gray-400">
                            📞 {order.phone} · {order.deliveryType === "dine-in" ? "🪑 Dine-in" : order.deliveryType === "delivery" ? "🛵 Delivery" : "🚶 Pickup"}
                          </p>
                          {order.deliveryType === "delivery" && (
                            <div className="mt-1 bg-white/5 p-2 rounded-lg text-xs text-gray-300">
                              <p><span className="font-semibold">Address:</span> {order.address}</p>
                              {order.landmark && <p><span className="font-semibold">Landmark:</span> {order.landmark}</p>}
                            </div>
                          )}
                          <p className="text-xs text-gray-500 mt-1 font-mono">{order._id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-orange-400 font-black text-xl">₹{order.total}</p>
                          <p className="text-xs text-gray-500">{order.items?.length} items</p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {order.items?.map((item, j) => (
                          <span key={j} className="text-xs glass-light px-2 py-1 rounded-full text-gray-300">
                            {item.name} x{item.qty}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Status Controls */}
                    <div className="flex flex-col gap-2 min-w-36">
                      {["Received", "Preparing", "Ready", "Out for Delivery", "Completed"].map((s) => (
                        <button
                          key={s}
                          onClick={() => updateOrderStatus(order._id, s)}
                          className={`text-xs font-semibold px-3 py-2 rounded-lg transition-all ${
                            order.status === s
                              ? "bg-orange-500 text-white"
                              : "glass-light text-gray-400 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* ---- MENU MANAGEMENT ---- */}
          {activeSection === "menu" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="text-gray-400 text-sm">{menuItems.length} items</p>
                <button onClick={() => setAddModal(true)} className="btn-primary text-sm py-2 px-5">
                  + Add Item
                </button>
              </div>

              <div className="grid gap-3">
                {menuItems.map((item) => (
                  <div key={item.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-sm">{item.name}</p>
                        <span className={item.isVeg ? "badge-veg" : "badge-nonveg"}>{item.isVeg ? "VEG" : "NON-VEG"}</span>
                        {!item.available && <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">Unavailable</span>}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{item.category} · ₹{item.price}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleItemAvailability(item.id)}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                          item.available !== false ? "bg-green-500/15 text-green-400 hover:bg-green-500/25" : "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                        }`}
                      >
                        {item.available !== false ? "Available" : "Hidden"}
                      </button>
                      <button onClick={() => setEditItem(item)} className="w-8 h-8 glass-light rounded-lg flex items-center justify-center hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                        <i className="fa-solid fa-pen text-xs"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Item Modal */}
              <AnimatePresence>
                {addModal && (
                  <>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAddModal(false)} className="fixed inset-0 bg-black/70 z-50 backdrop-blur" />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md glass rounded-2xl p-6 z-50 border border-orange-500/10"
                    >
                      <h3 className="font-bold text-lg mb-5">Add New Item</h3>
                      <div className="space-y-4">
                        <input placeholder="Item Name" className="input-dark" value={newItem.name} onChange={(e) => setNewItem((p) => ({ ...p, name: e.target.value }))} />
                        <input placeholder="Price (₹)" type="number" className="input-dark" value={newItem.price} onChange={(e) => setNewItem((p) => ({ ...p, price: e.target.value }))} />
                        <textarea placeholder="Description" rows={2} className="input-dark resize-none" value={newItem.description} onChange={(e) => setNewItem((p) => ({ ...p, description: e.target.value }))} />
                        <select className="input-dark" value={newItem.category} onChange={(e) => setNewItem((p) => ({ ...p, category: e.target.value }))}>
                          {["Momos", "Maggi", "Coffee", "Burger", "Patties", "Beverages", "Snacks"].map((c) => <option key={c}>{c}</option>)}
                        </select>
                        <div className="flex gap-3">
                          <button
                            onClick={() => {
                              if (!newItem.name || !newItem.price) { toast.error("Fill all fields!"); return; }
                              setMenuItems((p) => [...p, { ...newItem, id: Date.now(), price: parseInt(newItem.price), image: "/momos.png", rating: 4.5, available: true }]);
                              setNewItem({ name: "", category: "Momos", price: "", description: "", isVeg: true });
                              setAddModal(false);
                              toast.success("Item added! 🎉");
                            }}
                            className="btn-primary flex-1 justify-center"
                            style={{ display: "flex" }}
                          >
                            Add Item
                          </button>
                          <button onClick={() => setAddModal(false)} className="btn-secondary flex-1 justify-center" style={{ display: "flex" }}>Cancel</button>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ---- ANALYTICS ---- */}
          {activeSection === "analytics" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { label: "Total Revenue (All Time)", value: `₹${orders.reduce((s, o) => s + o.total, 0)}`, icon: "💰", desc: "From all orders" },
                  { label: "Avg Order Value", value: `₹${Math.round(orders.reduce((s, o) => s + o.total, 0) / (orders.length || 1))}`, icon: "📊", desc: "Per customer" },
                  { label: "Completion Rate", value: `${Math.round((orders.filter(o => o.status === "Completed").length / (orders.length || 1)) * 100)}%`, icon: "✅", desc: "Completed orders" },
                ].map((s) => (
                  <div key={s.label} className="glass rounded-2xl p-6">
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="text-2xl font-black gradient-text">{s.value}</div>
                    <div className="text-sm font-semibold mt-1">{s.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
                  </div>
                ))}
              </div>

              {/* Status breakdown */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-5">Order Status Breakdown</h3>
                {["Received", "Preparing", "Ready", "Completed"].map((s) => {
                  const count = orders.filter((o) => o.status === s).length;
                  const pct = orders.length ? (count / orders.length) * 100 : 0;
                  return (
                    <div key={s} className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{s}</span>
                        <span className="text-gray-400">{count} orders ({Math.round(pct)}%)</span>
                      </div>
                      <div className="h-2 bg-white/05 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Best sellers */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-5">Best Selling Categories</h3>
                <div className="space-y-3">
                  {["Momos", "Coffee", "Burger", "Maggi", "Patties"].map((cat, i) => (
                    <div key={cat} className="flex items-center gap-3">
                      <span className="text-gray-400 text-sm w-20">{cat}</span>
                      <div className="flex-1 h-2 bg-white/05 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${90 - i * 15}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                        />
                      </div>
                      <span className="text-xs text-gray-500 w-8">{90 - i * 15}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
