"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { menuData } from "@/data/menu";
import FoodCard from "@/components/FoodCard";

const reviews = [
  { name: "Rahul Sharma", text: "Best momos near Sagar station! Always fresh and tasty. I order every time I travel.", stars: 5, emoji: "🍜" },
  { name: "Priya Singh", text: "The cold coffee is absolutely amazing. Perfect for hot summer days. Highly recommend!", stars: 5, emoji: "☕" },
  { name: "Amit Verma", text: "Quick service and great taste. Staff is very friendly. My goto place near railway station.", stars: 4, emoji: "🍔" },
  { name: "Neha Patel", text: "Tandoori momos are a must-try! And the maggi is so comforting. Love this place!", stars: 5, emoji: "🥟" },
];

function FloatingParticle({ style }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full bg-orange-500/30"
      style={style}
      animate={{
        y: [0, -30, 0],
        opacity: [0.3, 0.8, 0.3],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        delay: Math.random() * 2,
      }}
    />
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const popularItems = menuData.filter((item) => item.popular).slice(0, 6);

  const particles = Array.from({ length: 12 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  }));

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <Image
            src="/hero.png"
            alt="Shakti Fast Food"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black" />
        </motion.div>

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />

        {/* Floating Particles */}
        {particles.map((p, i) => (
          <FloatingParticle key={i} style={{ left: p.left, top: p.top }} />
        ))}

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 glass-light px-5 py-2 rounded-full text-sm text-orange-400 font-medium mb-6 border border-orange-500/20"
            >
              <i className="fa-solid fa-train text-xs"></i>
              Near Sagar Railway Station
              <i className="fa-solid fa-train text-xs"></i>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-4 leading-none font-poppins tracking-tight" style={{ fontFamily: "Poppins, sans-serif" }}>
              <span className="text-white">Shakti</span>{" "}
              <span className="gradient-text orange-glow-text">Fast Food</span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-4 leading-relaxed"
            >
              Fresh Taste • Quick Service • Railway Station Favorite
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 max-w-xl mx-auto mb-10 text-sm md:text-base"
            >
              Whether you're a traveler catching a train or a local foodie, Shakti Fast Food delivers comfort, flavor, and convenience in every bite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/menu" className="btn-primary text-base px-8 py-4">
                🍔 Order Food
              </Link>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn-secondary text-base px-8 py-4">
                📍 View Location
              </a>
              <a href="tel:+917777777777" className="btn-secondary text-base px-8 py-4">
                📞 Call Now
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1">
            <motion.div
              className="w-1 h-2 bg-orange-400 rounded-full"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </div>
        </motion.div>
      </section>

      {/* ==================== STATS SECTION ==================== */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: "500+", label: "Happy Customers Daily", icon: "😊" },
            { num: "24+", label: "Menu Items", icon: "🍽️" },
            { num: "15+", label: "Years of Service", icon: "🏆" },
            { num: "4.8★", label: "Average Rating", icon: "⭐" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-orange-500/20 transition-all"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-black gradient-text">{stat.num}</div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== POPULAR DISHES ==================== */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-10"
          >
            <div>
              <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Most Loved</p>
              <h2 className="section-title">Popular Dishes</h2>
            </div>
            <Link href="/menu" className="btn-ghost text-sm hidden md:flex items-center gap-2">
              View All Menu →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/menu" className="btn-primary">
              🍽️ See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CAFE EXPERIENCE ==================== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden orange-glow">
              <Image src="/hero.png" alt="Shakti Cafe" width={600} height={450} className="w-full h-80 object-cover" />
            </div>
            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 border border-orange-500/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm">🚂</div>
                <div>
                  <p className="font-bold text-sm">Railway Station</p>
                  <p className="text-xs text-gray-400">50m away</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-2">Our Story</p>
            <h2 className="section-title mb-6">Cozy Cafe Vibes with Lightning-Fast Service</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Whether you're catching a train or hanging out with friends, Shakti Fast Food brings cozy cafe vibes with lightning-fast service. We've been serving Sagar's favorite quick bites for over 15 years.
            </p>
            <div className="space-y-4">
              {[
                { icon: "⚡", title: "Super Fast Service", desc: "Your food ready in under 5 minutes" },
                { icon: "🌿", title: "Always Fresh", desc: "Made fresh, served hot, every order" },
                { icon: "💰", title: "Value for Money", desc: "Premium taste at affordable prices" },
              ].map((f) => (
                <div key={f.title} className="flex gap-4 p-4 glass-light rounded-xl">
                  <div className="text-2xl">{f.icon}</div>
                  <div>
                    <p className="font-semibold text-sm">{f.title}</p>
                    <p className="text-xs text-gray-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== TRAIN QUICK ORDER ==================== */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass rounded-3xl overflow-hidden p-12 text-center border border-orange-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5" />
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-red-500/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="text-5xl mb-4">🚂</div>
              <h2 className="section-title mb-4">Train Quick Order</h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                Pre-order your favorite quick bites before reaching the station. Pick it up instantly — no waiting, just eating!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
                {[
                  { combo: "☕ Coffee + Patties", price: "₹75", tag: "Traveler Fav" },
                  { combo: "🥟 Momos + Cold Drink", price: "₹120", tag: "Best Value" },
                  { combo: "🍜 Maggi Combo", price: "₹90", tag: "Hot Fav" },
                ].map((c) => (
                  <div key={c.combo} className="glass-light rounded-xl p-4">
                    <div className="text-sm font-semibold mb-1">{c.combo}</div>
                    <div className="text-orange-400 font-black">{c.price}</div>
                    <div className="text-xs text-gray-500 mt-1">{c.tag}</div>
                  </div>
                ))}
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/menu" className="btn-primary text-lg px-12 py-5 inline-flex orange-glow">
                  ⚡ ORDER FOOD NOW
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== REVIEWS ==================== */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Testimonials</p>
            <h2 className="section-title">What Customers Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-orange-500/20 transition-all"
              >
                <div className="text-3xl mb-3">{r.emoji}</div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <i key={j} className="fa-solid fa-star text-yellow-400 text-xs"></i>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">"{r.text}"</p>
                <p className="text-orange-400 font-semibold text-sm">— {r.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MAP / LOCATION ==================== */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-1">Find Us</p>
            <h2 className="section-title">We Are Right Here</h2>
          </motion.div>

          <div className="glass rounded-3xl overflow-hidden border border-orange-500/10">
            <div className="relative">
              <iframe
                title="Shakti Fast Food Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.0!2d78.7378!3d23.8388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3978c1b1f5557ec3%3A0x45d0b2d73e7c8659!2sSagar%20Railway%20Station!5e0!3m2!1sen!2sin!4v1620000000000"
                className="w-full h-80 grayscale opacity-70 hover:opacity-90 transition-opacity"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
            <div className="p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-location-dot text-orange-400 text-xl"></i>
                </div>
                <div>
                  <p className="font-bold">Near Railway Station Platform</p>
                  <p className="text-gray-400 text-sm">Sagar, Madhya Pradesh, India</p>
                </div>
              </div>
              <div className="flex gap-3">
                <a href="tel:+917777777777" className="btn-primary text-sm py-2 px-5">📞 Call Us</a>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-5">Get Directions</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
