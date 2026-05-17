"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function Tilt3DCard({ item }) {
  const ref = useRef(null);
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);
  const glowX = useTransform(xSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(ySpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  };

  const resetMouse = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  const handleAdd = () => {
    addItem(item);
    toast.success(`${item.name} added! 🎉`, { icon: "🛒" });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={resetMouse}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      whileHover={{ scale: 1.03, z: 20 }}
      transition={{ scale: { duration: 0.2 } }}
      className="food-card group relative"
    >
      {/* 3D Glow Layer */}
      {hovered && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-10 opacity-30"
          style={{
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(255,122,0,0.5), transparent 60%)`,
          }}
        />
      )}

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Popular Badge with pulse */}
        {item.popular && (
          <motion.div
            className="absolute top-3 left-3"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-orange-500/40">
              🔥 Popular
            </span>
          </motion.div>
        )}

        {/* Custom Badge */}
        {item.badge && !item.popular && (
          <div className="absolute top-3 left-3">
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              {item.badge}
            </span>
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
          <span className="text-xs font-semibold text-white">{item.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4" style={{ transform: "translateZ(20px)" }}>
        <h3 className="font-bold text-base mb-1 leading-tight text-white">{item.name}</h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">{item.description}</p>

        {/* Half price badge if available */}
        {item.halfPrice && (
          <p className="text-xs text-gray-500 mb-2">
            Half: <span className="text-orange-400 font-semibold">₹{item.halfPrice}</span>
          </p>
        )}

        {/* Bottom row */}
        <div className="flex items-center justify-between">
          <span className="text-orange-400 font-black text-xl">₹{item.price}</span>
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={handleAdd}
            className="btn-primary text-xs py-2 px-4"
          >
            + Add
          </motion.button>
        </div>

        {/* Shimmer bottom line on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, #ff7a00, #ff4a4a, #ff7a00)",
            backgroundSize: "200%",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={hovered ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
