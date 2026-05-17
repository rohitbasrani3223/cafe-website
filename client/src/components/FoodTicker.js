"use client";
import { tickerItems } from "@/data/menu";

export default function FoodTicker() {
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="relative overflow-hidden border-y border-orange-500/15 bg-orange-500/5 py-3">
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #0a0a0a, transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #0a0a0a, transparent)" }} />

      <div
        className="flex gap-8"
        style={{
          animation: "ticker-scroll 40s linear infinite",
          width: "max-content",
          animationTimingFunction: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0 text-sm">
            <span className="text-orange-400 font-bold">{item}</span>
            <span className="text-orange-500/30 ml-2">•</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
