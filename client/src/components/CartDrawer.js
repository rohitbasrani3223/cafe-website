"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="cart-overlay"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="cart-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/08">
              <div>
                <h2 className="text-xl font-bold">Your Cart</h2>
                <p className="text-sm text-gray-400">{items.length} item{items.length !== 1 ? "s" : ""}</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <i className="fa-solid fa-xmark text-gray-300"></i>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="text-6xl mb-4">🛒</div>
                  <p className="text-gray-400 text-lg font-medium">Your cart is empty</p>
                  <p className="text-gray-500 text-sm mt-1">Add some delicious food!</p>
                  <Link
                    href="/menu"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary mt-6 text-sm"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-3 p-3 rounded-xl glass-light"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-800">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{item.name}</p>
                        <p className="text-orange-400 font-bold">₹{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-bold text-sm">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 rounded-full bg-orange-500/20 flex items-center justify-center hover:bg-orange-500/30 transition-all text-sm font-bold text-orange-400"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-7 h-7 rounded-full hover:bg-red-500/20 flex items-center justify-center transition-all text-red-400"
                      >
                        <i className="fa-solid fa-trash text-xs"></i>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-white/08 space-y-4">
                <div className="glass-light rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>GST (5%)</span>
                    <span>₹{Math.round(total * 0.05)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-white/08 pt-2">
                    <span>Total</span>
                    <span className="gradient-text">₹{total + Math.round(total * 0.05)}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full justify-center py-4 text-base"
                  style={{ display: "flex" }}
                >
                  Proceed to Checkout →
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full text-center text-sm text-gray-500 hover:text-red-400 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
