"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { menuData } from "@/data/menu";
import Tilt3DCard from "@/components/Tilt3DCard";
import FloatingPills from "@/components/FloatingPills";
import FoodTicker from "@/components/FoodTicker";

const reviews = [
  { name: "Rahul S.", text: "Best momos near station! ₹50 full plate is unbeatable. Daily routine now.", stars: 5, emoji: "🥟" },
  { name: "Priya M.", text: "Kadak chai at ₹10 is pure life. Nothing beats it on a cold morning!", stars: 5, emoji: "☕" },
  { name: "Amit K.", text: "3-Layer Butter Cheese Sandwich is insane value at ₹100. Highly recommend.", stars: 5, emoji: "🥪" },
  { name: "Neha P.", text: "Punjabi Tadka Maggi is ₹100 well spent. So filling and delicious!", stars: 5, emoji: "🍜" },
];

function ScrollReveal({ children, delay = 0, direction = "up" }) {
  const variants = {
    hidden: { opacity: 0, y: direction === "up" ? 40 : direction === "down" ? -40 : 0, x: direction === "left" ? 40 : direction === "right" ? -40 : 0 },
    visible: { opacity: 1, y: 0, x: 0 },
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center gap-4 my-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      <div className="w-2 h-2 rounded-full bg-orange-500" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const popularItems = menuData.filter((i) => i.popular).slice(0, 6);

  return (
    <div className="min-h-screen bg-background overflow-hidden">

      {/* ═══════════════════════════════════════
          HERO — CINEMATIC PARALLAX
      ═══════════════════════════════════════ */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax BG */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, scale: heroScale }}>
          <Image src="/hero.png" alt="Shakti Fast Food" fill className="object-cover opacity-40" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black" />
        </motion.div>

        {/* Ambient glows */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-orange-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-red-500/8 rounded-full blur-3xl" />

        {/* Floating Food Pills */}
        <FloatingPills />

        {/* Hero Content */}
        <motion.div className="relative z-10 text-center px-4 max-w-5xl mx-auto" style={{ opacity: heroOpacity }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-orange-500/20"
            style={{ background: "rgba(255,122,0,0.08)", backdropFilter: "blur(12px)" }}
          >
            <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>🚂</motion.span>
            <span className="text-orange-400">Near Sagar Railway Station</span>
            <motion.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>🚂</motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-9xl font-black mb-4 leading-none tracking-tighter"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            <span className="text-white">Shakti</span>{" "}
            <motion.span
              className="gradient-text"
              style={{ textShadow: "0 0 60px rgba(255,122,0,0.4)" }}
              animate={{ filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              Fast Food
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-gray-300 mb-2"
          >
            Fresh Taste • Quick Service • Railway Station Favorite
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="text-gray-500 text-sm mb-10"
          >
            Chai ₹5 • Momos ₹50 • Maggi ₹40 • Sandwich ₹40 • Patties ₹20
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/menu" className="btn-primary text-base px-8 py-4">🍔 Order Food</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a href="tel:+918959551315" className="btn-secondary text-base px-8 py-4">📞 +91 89595 51315</a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a href="#location" className="btn-secondary text-base px-8 py-4">📍 Find Us</a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <span className="text-[10px] text-gray-600 uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/15 rounded-full flex justify-center pt-1.5">
            <motion.div className="w-1 h-2 bg-orange-500 rounded-full" animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          FOOD TICKER MARQUEE
      ═══════════════════════════════════════ */}
      <FoodTicker />

      {/* ═══════════════════════════════════════
          STATS
      ═══════════════════════════════════════ */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { num: "₹5", label: "Chai starts from", icon: "☕" },
            { num: "30+", label: "Menu Items", icon: "🍽️" },
            { num: "15+", label: "Years of Service", icon: "🏆" },
            { num: "4.9★", label: "Customer Rating", icon: "⭐" },
          ].map((s, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.04, borderColor: "rgba(255,122,0,0.3)" }}
                className="glass rounded-2xl p-5 text-center cursor-default"
              >
                <motion.div
                  className="text-3xl mb-2"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
                >
                  {s.icon}
                </motion.div>
                <div className="text-2xl md:text-3xl font-black gradient-text">{s.num}</div>
                <div className="text-xs text-gray-400 mt-1">{s.label}</div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SCROLLYTELLING — SHOP INTRO
      ═══════════════════════════════════════ */}
      <section className="py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl overflow-hidden relative"
                style={{ boxShadow: "0 0 60px rgba(255,122,0,0.2)" }}
              >
                <Image src="/shop-night.png" alt="Shakti Fast Food Shop" width={600} height={450} className="w-full h-96 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Overlay card */}
                <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold">Open Now</span>
                  <span className="text-gray-400 text-xs ml-auto">6 AM – 11 PM</span>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-6 -right-4 glass rounded-2xl p-3 border border-orange-500/20"
              >
                <p className="text-xs text-gray-400">📞 Call Us</p>
                <p className="font-bold text-orange-400 text-sm">8959551315</p>
              </motion.div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <div>
              <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-3">The Real Deal</p>
              <h2 className="section-title mb-5">
                Sagar's Most Loved<br />
                <span className="gradient-text">Street Food Spot</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Right at the heart of Sagar near the Railway Station — Shakti Fast Food has been serving hot chai, fresh momos, crispy patties and much more for over 15 years. A plate of momos for ₹50, a glass of chai for just ₹5 — real food, real value.
              </p>
              <div className="space-y-3">
                {[
                  { icon: "🚂", title: "50m from Railway Platform", desc: "Catch a bite before your train" },
                  { icon: "⚡", title: "5-Minute Service", desc: "Fast food that's actually fast" },
                  { icon: "💰", title: "Chai starts at just ₹5", desc: "Best prices in Sagar, guaranteed" },
                ].map((f) => (
                  <motion.div
                    key={f.title}
                    whileHover={{ x: 6, borderColor: "rgba(255,122,0,0.3)" }}
                    className="flex gap-4 p-4 glass-light rounded-xl"
                  >
                    <span className="text-2xl">{f.icon}</span>
                    <div>
                      <p className="font-semibold text-sm">{f.title}</p>
                      <p className="text-xs text-gray-400">{f.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SectionDivider />

      {/* ═══════════════════════════════════════
          POPULAR ITEMS — 3D TILT CARDS
      ═══════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Most Ordered</p>
                <h2 className="section-title">Popular Picks</h2>
                <p className="text-gray-500 text-sm mt-1">Hover karo — 3D mein tilt hoga 😉</p>
              </div>
              <Link href="/menu" className="btn-ghost text-sm flex items-center gap-2">
                Full Menu →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7" style={{ perspective: "1200px" }}>
            {popularItems.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.08}>
                <Tilt3DCard item={item} />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link href="/menu" className="btn-primary text-base px-10 py-4">
                🍽️ See All {menuData.length}+ Items
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ═══════════════════════════════════════
          SCROLLYTELLING — MENU CATEGORIES REVEAL
      ═══════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-2">What We Serve</p>
              <h2 className="section-title">The Shakti Menu</h2>
              <p className="text-gray-500 mt-2">Real prices, real food — from ₹5 to ₹100</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { cat: "Chai & Coffee", items: "Masala Chai ₹5 • Kadak Chai ₹10 • Coffee ₹15", icon: "☕", img: "/chai-snacks.png", color: "from-amber-500/20 to-orange-500/10" },
              { cat: "Momos", items: "Steam ₹50 • Fried ₹70 • Paneer ₹80", icon: "🥟", img: "/momos.png", color: "from-red-500/20 to-orange-500/10" },
              { cat: "Maggi", items: "Plain ₹40 • Cheese ₹70 • Punjabi ₹100", icon: "🍜", img: "/maggi.png", color: "from-yellow-500/20 to-orange-500/10" },
              { cat: "Sandwich", items: "Masala ₹40 • Cheese ₹60 • 3-Layer ₹100", icon: "🥪", img: "/sandwich-fries.png", color: "from-green-500/20 to-orange-500/10" },
              { cat: "Patties", items: "Plain ₹20 • Masala ₹40 • Paneer ₹60", icon: "🥐", img: "/patties.png", color: "from-orange-500/20 to-red-500/10" },
              { cat: "Fries", items: "Finger Chips ₹50 • Twister ₹60 • Peri Peri ₹70", icon: "🍟", img: "/sandwich-fries.png", color: "from-yellow-500/20 to-red-500/10" },
              { cat: "Sweet Corn", items: "Sweet Corn ₹30 • Masala ₹50 • Crispy ₹70", icon: "🌽", img: "/chai-snacks.png", color: "from-lime-500/20 to-orange-500/10" },
              { cat: "Beverages", items: "Cold Coffee ₹50 • Cold Drinks & More", icon: "🥤", img: "/coffee.png", color: "from-blue-500/20 to-orange-500/10" },
            ].map((c, i) => (
              <ScrollReveal key={c.cat} delay={i * 0.07}>
                <motion.div
                  whileHover={{ scale: 1.04, y: -4 }}
                  className={`glass rounded-2xl overflow-hidden group cursor-pointer bg-gradient-to-br ${c.color}`}
                >
                  <div className="h-28 overflow-hidden relative">
                    <img src={c.img} alt={c.cat} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-3 text-2xl">{c.icon}</div>
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-sm mb-1">{c.cat}</p>
                    <p className="text-xs text-gray-400 leading-relaxed">{c.items}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ═══════════════════════════════════════
          QUICK COMBO ORDER — CTA
      ═══════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div
              className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center border border-orange-500/10"
              style={{ background: "linear-gradient(135deg, rgba(255,122,0,0.08), rgba(255,74,74,0.05))" }}
            >
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-red-500/10 rounded-full blur-3xl" />

              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-6xl mb-4 relative z-10"
              >
                🚂
              </motion.div>
              <h2 className="section-title relative z-10 mb-4">Catching a Train?</h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-10 relative z-10">
                Pre-order before you reach the station. Pick up instantly — no waiting!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 relative z-10">
                {[
                  { combo: "☕ Chai + Patties", price: "₹25", tag: "Most Popular Combo" },
                  { combo: "🥟 Momos + Cold Drink", price: "₹90", tag: "Traveler Fav" },
                  { combo: "🍜 Maggi + Chai", price: "₹45", tag: "Best Value" },
                ].map((c) => (
                  <motion.div
                    key={c.combo}
                    whileHover={{ scale: 1.04, borderColor: "rgba(255,122,0,0.4)" }}
                    className="glass-light rounded-xl p-4 text-left"
                  >
                    <div className="font-semibold text-sm mb-1">{c.combo}</div>
                    <div className="text-orange-400 font-black text-lg">{c.price}</div>
                    <div className="text-xs text-gray-500 mt-1">{c.tag}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div className="relative z-10" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/menu" className="btn-primary text-lg px-12 py-5 inline-flex"
                  style={{ boxShadow: "0 0 40px rgba(255,122,0,0.4)" }}
                >
                  ⚡ ORDER NOW
                </Link>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SectionDivider />

      {/* ═══════════════════════════════════════
          REVIEWS
      ═══════════════════════════════════════ */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Testimonials</p>
              <h2 className="section-title">What They Say</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((r, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, borderColor: "rgba(255,122,0,0.3)" }}
                  className="glass rounded-2xl p-6 h-full"
                >
                  <div className="text-3xl mb-3">{r.emoji}</div>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: r.stars }).map((_, j) => (
                      <i key={j} className="fa-solid fa-star text-yellow-400 text-xs" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">"{r.text}"</p>
                  <p className="text-orange-400 font-semibold text-sm">— {r.name}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          LOCATION
      ═══════════════════════════════════════ */}
      <section id="location" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Find Us</p>
              <h2 className="section-title">Near Railway Station, Sagar</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="glass rounded-3xl overflow-hidden border border-orange-500/10">
              <iframe
                title="Shakti Fast Food Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660!2d78.7378!3d23.8388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3978c1b1f5557ec3%3A0x45d0b2d73e7c8659!2sSagar%20Railway%20Station!5e0!3m2!1sen!2sin!4v1620000000000"
                className="w-full h-72"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen loading="lazy"
              />
              <div className="p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <i className="fa-solid fa-location-dot text-orange-400 text-xl" />
                  </div>
                  <div>
                    <p className="font-bold">Near Railway Station Platform, Sagar MP</p>
                    <p className="text-gray-400 text-sm">📞 +91 7400666523 • Open 2 AM – 11 PM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a href="tel:+917400666523" className="btn-primary text-sm py-2 px-5">📞 Call</a>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-5">Get Directions</a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
