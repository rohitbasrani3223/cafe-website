"use client";
import { motion } from "framer-motion";
import { pillItems } from "@/data/menu";

export default function FloatingPills() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {pillItems.map((pill, i) => {
        const startX = Math.random() * 80 + 5; // 5%-85% horizontal
        const startY = 70 + Math.random() * 20; // Start from bottom area
        const duration = 6 + Math.random() * 6; // 6-12s
        const delay = i * 0.8;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${startX}%`,
              bottom: `${20 + (i % 3) * 15}%`,
            }}
            animate={{
              y: [0, -(80 + Math.random() * 60), -(150 + Math.random() * 80)],
              opacity: [0, 1, 1, 0],
              x: [0, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 60],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut",
            }}
          >
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap"
              style={{
                background: "rgba(255, 122, 0, 0.15)",
                border: "1px solid rgba(255, 122, 0, 0.35)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                boxShadow: "0 0 12px rgba(255, 122, 0, 0.2)",
              }}
            >
              <span>{pill.emoji}</span>
              <span>{pill.label}</span>
              <span className="text-orange-400 font-bold">{pill.price}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
