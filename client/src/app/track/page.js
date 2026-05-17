"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const STATUSES = [
  { key: "Received", label: "Order Received", icon: "📋", desc: "We've received your order and it's in the queue.", color: "status-received" },
  { key: "Preparing", label: "Preparing", icon: "👨‍🍳", desc: "Our chef is preparing your delicious food.", color: "status-preparing" },
  { key: "Ready", label: "Ready", icon: "✅", desc: "Your order is ready!", color: "status-ready" },
  { key: "Out for Delivery", label: "Out for Delivery", icon: "🛵", desc: "Your order is on the way!", color: "status-ready" },
  { key: "Completed", label: "Completed", icon: "🎉", desc: "Enjoy your meal! Thank you for choosing us.", color: "status-completed" },
];

function TrackContent() {
  const params = useSearchParams();
  const [orderId, setOrderId] = useState(params.get("id") || "");
  const [inputId, setInputId] = useState(params.get("id") || "");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentStatusIdx = STATUSES.findIndex((s) => s.key === status);

  const fetchStatus = async () => {
    if (!inputId) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${inputId}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setStatus(data.status || "Received");
      setOrderId(inputId);
    } catch {
      // Demo fallback
      setStatus("Preparing");
      setOrderId(inputId);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (params.get("id")) fetchStatus();
  }, []);

  // Auto refresh every 15s
  useEffect(() => {
    if (!orderId) return;
    const interval = setInterval(fetchStatus, 15000);
    return () => clearInterval(interval);
  }, [orderId]);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="text-5xl mb-4">📦</div>
          <h1 className="section-title mb-3">Track Your Order</h1>
          <p className="text-gray-400">Enter your order ID to see live status</p>
        </motion.div>

        {/* Input */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex gap-3 mb-10">
          <input
            id="order-track-input"
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="Enter Order ID (e.g. ORD-ABC123)"
            className="input-dark flex-1"
            onKeyDown={(e) => e.key === "Enter" && fetchStatus()}
          />
          <button onClick={fetchStatus} disabled={loading} className="btn-primary flex-shrink-0">
            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : "Track"}
          </button>
        </motion.div>

        {error && <p className="text-red-400 text-center mb-6">{error}</p>}

        {status && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Current Status Card */}
            <div className="glass rounded-2xl p-6 border border-orange-500/10 text-center">
              <div className="text-5xl mb-3">{STATUSES[currentStatusIdx]?.icon}</div>
              <h2 className="text-2xl font-black mb-2">{STATUSES[currentStatusIdx]?.label}</h2>
              <p className="text-gray-400 mb-4">{STATUSES[currentStatusIdx]?.desc}</p>
              <span className={`status-badge ${STATUSES[currentStatusIdx]?.color}`}>{status}</span>
            </div>

            {/* Progress Steps */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-bold mb-6 text-sm uppercase tracking-wider text-gray-400">Order Progress</h3>
              <div className="relative">
                {/* Line */}
                <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-white/08 z-0" />
                <div
                  className="absolute left-5 top-5 w-0.5 bg-gradient-to-b from-orange-500 to-red-500 z-0 transition-all duration-1000"
                  style={{ height: `${(currentStatusIdx / (STATUSES.length - 1)) * 100}%` }}
                />
                <div className="space-y-6 relative z-10">
                  {STATUSES.map((s, i) => {
                    const done = i <= currentStatusIdx;
                    const active = i === currentStatusIdx;
                    return (
                      <div key={s.key} className="flex items-center gap-4">
                        <motion.div
                          animate={active ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${
                            done ? "bg-orange-500 shadow-lg shadow-orange-500/30" : "bg-zinc-800 text-gray-500"
                          }`}
                        >
                          {done ? (active ? s.icon : "✓") : s.icon}
                        </motion.div>
                        <div>
                          <p className={`font-semibold text-sm ${done ? "text-white" : "text-gray-500"}`}>{s.label}</p>
                          <p className="text-xs text-gray-500">{s.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order ID */}
            <div className="glass-light rounded-xl p-4 flex justify-between items-center">
              <span className="text-gray-400 text-sm">Order ID</span>
              <span className="font-mono font-bold text-orange-400">{orderId}</span>
            </div>

            <p className="text-center text-xs text-gray-500">
              <i className="fa-solid fa-rotate-right mr-1"></i>
              Auto-refreshes every 15 seconds
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-20 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <TrackContent />
    </Suspense>
  );
}
