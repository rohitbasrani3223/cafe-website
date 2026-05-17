"use client";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function FoodCard({ item }) {
  const { addItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="food-card group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Popular Badge */}
        {item.popular && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            🔥 Popular
          </div>
        )}

        {/* Veg Badge */}
        <div className="absolute top-3 right-3">
          <span className={item.isVeg ? "badge-veg" : "badge-nonveg"}>
            {item.isVeg ? "VEG" : "NON-VEG"}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur px-2 py-1 rounded-full">
          <i className="fa-solid fa-star text-yellow-400 text-xs"></i>
          <span className="text-xs font-semibold">{item.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-base mb-1 leading-tight">{item.name}</h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-orange-400 font-black text-xl">₹{item.price}</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => addItem(item)}
            className="btn-primary text-xs py-2 px-4"
          >
            + Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
