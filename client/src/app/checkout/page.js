"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items: cart, total: subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    deliveryType: "delivery", // Default to delivery as requested
    tableNo: "",
    address: "",
    landmark: "",
    notes: "",
    payment: "cash",
  });

  const gst = subtotal * 0.05;
  const deliveryFee = form.deliveryType === "delivery" ? 30 : 0;
  const total = subtotal + gst + deliveryFee;

  if (cart.length === 0 && !success) {
    return (
      <div className="min-h-screen pt-32 pb-16 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty!</h2>
        <button onClick={() => router.push("/menu")} className="btn-primary">Go to Menu</button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please fill required fields");
      return;
    }
    if (form.deliveryType === "delivery" && !form.address) {
      toast.error("Please provide a delivery address");
      return;
    }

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
          address: form.address,
          landmark: form.landmark,
          notes: form.notes,
          payment: form.payment,
          items: cart.map(item => ({ name: item.name, price: item.price, qty: item.qty })),
          total: Math.round(total)
        }),
      });

      const data = await res.json();
      if (res.ok || data._id) {
        setOrderId(data._id);
        clearCart();
        setSuccess(true);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (err) {
      toast.error("Could not connect to server. Running in offline fallback.");
      // Fallback
      setOrderId("ORD-" + Math.random().toString(36).substr(2, 6).toUpperCase());
      clearCart();
      setSuccess(true);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen pt-32 pb-16 px-4 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-8 max-w-md w-full text-center border border-orange-500/20">
          <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
            <i className="fa-solid fa-check"></i>
          </div>
          <h2 className="text-3xl font-black mb-2">Order Placed!</h2>
          <p className="text-gray-400 mb-6">Your order has been sent to the kitchen.</p>
          
          <div className="bg-black/50 rounded-xl p-4 mb-8">
            <p className="text-sm text-gray-500 mb-1">Order ID</p>
            <p className="text-2xl font-mono font-bold text-orange-400">{orderId}</p>
          </div>

          <button onClick={() => router.push(`/track?id=${orderId}`)} className="btn-primary w-full justify-center py-4 text-lg">
            Track Order 📍
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Left: Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2">Checkout</h1>
            <p className="text-gray-400">Complete your details to place the order.</p>
          </div>

          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5">
            {/* Delivery Type */}
            <div className="glass-light p-1 rounded-xl flex">
              {["delivery", "pickup", "dine-in"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setForm(p => ({ ...p, deliveryType: type }))}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg capitalize transition-all ${
                    form.deliveryType === type ? "bg-orange-500 text-white shadow-md" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {type === "delivery" ? "🛵 Delivery" : type === "pickup" ? "🚶 Pickup" : "🪑 Dine-in"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Full Name *</label>
                <input required value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} className="input-dark" placeholder="Rahul Kumar" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Phone Number *</label>
                <input required value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} className="input-dark" placeholder="9876543210" />
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {form.deliveryType === "dine-in" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <label className="text-xs text-gray-500 mb-1 block">Table Number</label>
                  <input value={form.tableNo} onChange={e => setForm(p => ({...p, tableNo: e.target.value}))} className="input-dark" placeholder="e.g. 4" />
                </motion.div>
              )}

              {form.deliveryType === "delivery" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Full Address *</label>
                    <textarea required rows={2} value={form.address} onChange={e => setForm(p => ({...p, address: e.target.value}))} className="input-dark resize-none" placeholder="House no, Building, Street area..." />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Landmark</label>
                    <input value={form.landmark} onChange={e => setForm(p => ({...p, landmark: e.target.value}))} className="input-dark" placeholder="Near Apollo Hospital" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">Any Special Instructions?</label>
              <input value={form.notes} onChange={e => setForm(p => ({...p, notes: e.target.value}))} className="input-dark" placeholder="Make it spicy, extra tissues etc." />
            </div>

            {/* Payment */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setForm(p => ({...p, payment: "cash"}))} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${form.payment === "cash" ? "border-orange-500 bg-orange-500/10 text-orange-400" : "border-white/10 text-gray-400"}`}>
                  <i className="fa-solid fa-money-bill-wave text-xl"></i>
                  <span className="text-sm font-semibold">Cash on {form.deliveryType === "delivery" ? "Delivery" : "Pickup"}</span>
                </button>
                <button type="button" onClick={() => setForm(p => ({...p, payment: "upi"}))} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${form.payment === "upi" ? "border-orange-500 bg-orange-500/10 text-orange-400" : "border-white/10 text-gray-400"}`}>
                  <i className="fa-solid fa-qrcode text-xl"></i>
                  <span className="text-sm font-semibold">Pay via UPI</span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Right: Summary */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div className="glass rounded-2xl p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {cart.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <div className="flex gap-2 text-gray-300">
                    <span className="font-bold text-white">{item.qty}x</span>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm text-gray-400 border-t border-white/10 pt-4 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              {form.deliveryType === "delivery" && (
                <div className="flex justify-between text-orange-400">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-xl font-black border-t border-white/10 pt-4 mb-6">
              <span>Total</span>
              <span className="text-orange-400">₹{Math.round(total)}</span>
            </div>

            <button
              form="checkout-form"
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-4 font-bold text-lg flex items-center gap-2"
            >
              {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-lock"></i>}
              {loading ? "Processing..." : `Place Order • ₹${Math.round(total)}`}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
