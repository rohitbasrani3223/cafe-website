"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FoodCard from "@/components/FoodCard";
import { menuData, categories } from "@/data/menu";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return menuData.filter((item) => {
      const matchCat = activeCategory === "All" || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="relative py-16 px-4 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-2">Fresh & Delicious</p>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Our Full Menu</h1>
          <p className="text-gray-400 max-w-lg mx-auto">Everything made fresh, served hot. Browse and add your favorites to cart!</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 max-w-lg mx-auto relative"
        >
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
          <input
            type="text"
            placeholder="Search food items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-dark pl-12"
            id="food-search"
          />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide justify-start md:justify-center"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25"
                  : "glass-light text-gray-400 hover:text-white hover:bg-white/08"
              }`}
            >
              {cat === "All" ? "🍽️ " : cat === "Momos" ? "🥟 " : cat === "Coffee" ? "☕ " : cat === "Burger" ? "🍔 " : cat === "Maggi" ? "🍜 " : cat === "Patties" ? "🥐 " : cat === "Beverages" ? "🥤 " : "🍟 "}
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Results Count */}
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Food Grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeCategory + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <FoodCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🍽️</div>
              <p className="text-gray-400 text-lg">No items found</p>
              <button onClick={() => { setSearch(""); setActiveCategory("All"); }} className="btn-primary mt-4 text-sm">
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
