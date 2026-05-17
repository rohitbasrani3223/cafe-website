"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { count, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/track", label: "Track Order" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40">
      <div className="glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black text-sm shadow-lg group-hover:scale-110 transition-transform">
                S
              </div>
              <span className="font-bold text-lg tracking-tight">
                Shakti <span className="gradient-text">Fast Food</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-white px-4 py-2 rounded-full transition-all hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link
                href="/menu"
                className="hidden md:flex btn-primary text-sm py-2 px-5"
              >
                🍔 Order Now
              </Link>

              {/* Cart Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="relative w-10 h-10 flex items-center justify-center rounded-full glass-light hover:bg-white/10 transition-all"
                aria-label="Cart"
              >
                <i className="fa-solid fa-cart-shopping text-white/80"></i>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-full glass-light"
              >
                <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-white/80`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 px-4 pb-4"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-gray-300 hover:text-white border-b border-white/5 text-sm"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/menu"
                onClick={() => setMenuOpen(false)}
                className="btn-primary text-sm mt-4 justify-center"
                style={{ display: "flex" }}
              >
                🍔 Order Now
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
