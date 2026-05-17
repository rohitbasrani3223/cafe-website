"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", deliveryType: "pickup", notes: "", payment: "cash", tableNo: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");

  const gst = Math.round(total * 0.05);
  const grandTotal = total + gst;

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) { toast.error("Your cart is empty!"); return; }
    if (!form.name || !form.phone) { toast.error("Please fill all required fields!"); return; }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          phone: form.phone,
          deliveryType: form.deliveryType,
          tableNo: form.tableNo,
          notes: form.notes,
          payment: form.payment,
          items: items.map((i) => ({ name: i.name, price: i.price, qty: i.qty })),
          total: grandTotal,
          status: "Received",
        }),
      });
      const data = await res.json();
      setOrderId(data._id || data.orderId || "ORD-" + Date.now());
      clearCart();
      setSubmitted(true);
    } catch (err) {
      // Offline fallback — simulate order
      const fakeId = "ORD-" + Math.random().toString(36).substr(2, 6).toUpperCase();
      setOrderId(fakeId);
      clearCart();
      setSubmitted(true);
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-10 text-center max-w-md w-full border border-green-500/20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="text-7xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="text-3xl font-black mb-2">Order Placed!</h2>
          <p className="text-gray-400 mb-4">Your order is being prepared with love 🍜</p>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 mb-6">
            <p className="text-xs text-gray-400 mb-1">Order ID</p>
            <p className="font-mono font-bold text-orange-400 text-lg">{orderId}</p>
          </div>
          <p className="text-sm text-gray-500 mb-8">Keep this ID to track your order status</p>
          <div className="flex flex-col gap-3">
            <button onClick={() => router.push(`/track?id=${orderId}`)} className="btn-primary justify-center">
              📦 Track My Order
            </button>
            <button onClick={() => router.push("/menu")} className="btn-secondary justify-center">
              Order More Food
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="section-title mb-2">Checkout</h1>
          <p className="text-gray-400">Almost there! Fill in your details to place the order.</p>
        </motion.div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-400 text-lg mb-4">Your cart is empty!</p>
            <button onClick={() => router.push("/menu")} className="btn-primary">Browse Menu</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
            {/* Left: Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2"><i className="fa-solid fa-user text-orange-400"></i> Your Details</h3>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Full Name *</label>
                  <input id="checkout-name" name="name" value={form.name} onChange={handleChange} required placeholder="Enter your name" className="input-dark" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Phone Number *</label>
                  <input id="checkout-phone" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" className="input-dark" />
                </div>
              </div>

              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2"><i className="fa-solid fa-utensils text-orange-400"></i> Order Type</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["pickup", "dine-in"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, deliveryType: type }))}
                      className={`p-3 rounded-xl border text-sm font-semibold transition-all ${
                        form.deliveryType === type ? "border-orange-500 bg-orange-500/10 text-orange-400" : "border-white/10 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      {type === "pickup" ? "🚶 Pickup" : "🪑 Dine-in"}
                    </button>
                  ))}
                </div>
                {form.deliveryType === "dine-in" && (
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Table Number</label>
                    <input name="tableNo" value={form.tableNo} onChange={handleChange} placeholder="e.g. Table 3" className="input-dark" />
                  </div>
                )}
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Special Notes</label>
                  <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special requests?" rows={3} className="input-dark resize-none" />
                </div>
              </div>

              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2"><i className="fa-solid fa-credit-card text-orange-400"></i> Payment</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[{ v: "cash", label: "💵 Cash" }, { v: "upi", label: "📱 UPI" }].map((p) => (
                    <button
                      key={p.v}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, payment: p.v }))}
                      className={`p-3 rounded-xl border text-sm font-semibold transition-all ${
                        form.payment === p.v ? "border-orange-500 bg-orange-500/10 text-orange-400" : "border-white/10 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                {form.payment === "upi" && (
                  <div className="text-center p-6 glass-light rounded-xl">
                    <div className="w-32 h-32 bg-white mx-auto rounded-xl flex items-center justify-center mb-3">
                      <span className="text-black text-xs font-bold text-center p-2">UPI QR Code<br/>(Coming Soon)</span>
                    </div>
                    <p className="text-sm text-gray-400">UPI: shakti@upi</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right: Order Summary */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><i className="fa-solid fa-receipt text-orange-400"></i> Order Summary</h3>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-gray-400">x{item.qty}</p>
                      </div>
                      <p className="text-orange-400 font-bold text-sm">₹{item.price * item.qty}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/08 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between font-black text-xl border-t border-white/08 pt-3">
                    <span>Grand Total</span>
                    <span className="gradient-text">₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full justify-center py-5 text-lg font-black disabled:opacity-60"
                style={{ display: "flex" }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <i className="fa-solid fa-spinner fa-spin"></i> Placing Order...
                  </span>
                ) : (
                  "🍔 Place Order"
                )}
              </motion.button>
            </motion.div>
          </form>
        )}
      </div>
    </div>
  );
}
