"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Shakti Fast Food Hero"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">
              Fresh Taste • Quick Service • Railway Station Favorite
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-glow">
              Shakti Fast Food
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-8">
              Located conveniently near the railway station platform, Shakti Fast Food is one of Sagar’s favorite quick-bite destinations. Whether you're a traveler or a local, we deliver comfort and flavor in every bite.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 orange-glow flex items-center justify-center gap-2 transform hover:scale-105">
              🍔 Order Food
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 glass flex items-center justify-center gap-2 transform hover:scale-105">
              📍 View Location
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 glass flex items-center justify-center gap-2 transform hover:scale-105">
              📞 Call Now
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2"
          >
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* Popular Dishes Carousel (Horizontal Scroll Simulation or Grid) */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Popular Dishes</h2>
          <p className="text-zinc-400">Our customers' absolute favorites</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glass rounded-2xl overflow-hidden group hover:orange-glow transition-all duration-300"
          >
            <div className="h-48 bg-zinc-800 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
                Momos Image
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">Steam Momos</h3>
                <span className="text-green-500 text-xs font-bold border border-green-500 px-2 py-0.5 rounded">VEG</span>
              </div>
              <p className="text-zinc-400 text-sm mb-4">Fresh and steaming hot momos served with spicy chutney.</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold text-lg">₹90</span>
                <button className="bg-white/10 hover:bg-white/20 text-sm font-medium py-2 px-4 rounded-full transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glass rounded-2xl overflow-hidden group hover:orange-glow transition-all duration-300"
          >
            <div className="h-48 bg-zinc-800 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
                Coffee Image
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">Creamy Coffee</h3>
                <span className="text-green-500 text-xs font-bold border border-green-500 px-2 py-0.5 rounded">VEG</span>
              </div>
              <p className="text-zinc-400 text-sm mb-4">Rich, creamy, and energizing coffee for travelers.</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold text-lg">₹50</span>
                <button className="bg-white/10 hover:bg-white/20 text-sm font-medium py-2 px-4 rounded-full transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glass rounded-2xl overflow-hidden group hover:orange-glow transition-all duration-300"
          >
            <div className="h-48 bg-zinc-800 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
                Burger Image
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">Cheese Burger</h3>
                <span className="text-green-500 text-xs font-bold border border-green-500 px-2 py-0.5 rounded">VEG</span>
              </div>
              <p className="text-zinc-400 text-sm mb-4">Loaded with cheese and fresh veggies.</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold text-lg">₹80</span>
                <button className="bg-white/10 hover:bg-white/20 text-sm font-medium py-2 px-4 rounded-full transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Order Section */}
      <section className="py-20 bg-zinc-900/50">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 relative z-10">Catching a Train?</h2>
            <p className="text-zinc-300 mb-8 max-w-xl mx-auto relative z-10">
              Pre-order your favorite quick bites before you reach the station and pick them up instantly.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 orange-glow transform hover:scale-105 relative z-10">
              ⚡ ORDER FOOD NOW
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center text-zinc-500 text-sm">
        <p>© 2026 Shakti Fast Food. All rights reserved.</p>
      </footer>
    </div>
  );
}
