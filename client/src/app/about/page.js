"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const timeline = [
  { year: "2010", event: "Shakti Fast Food Opens", desc: "Started as a small stall near the railway platform with just momos and chai." },
  { year: "2014", event: "Expanded Menu", desc: "Added burgers, Maggi, and cold coffee to the menu. Customer base doubled." },
  { year: "2018", event: "New Kitchen Setup", desc: "Upgraded to a full kitchen setup for better quality and faster service." },
  { year: "2022", event: "500+ Daily Customers", desc: "Became Sagar's most popular quick-bite destination near the station." },
  { year: "2026", event: "Going Digital", desc: "Launched online ordering platform for even faster, smarter service." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-3xl mx-auto">
          <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="section-title text-4xl md:text-6xl mb-6">
            More Than Just <span className="gradient-text">Fast Food</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            For over 15 years, Shakti Fast Food has been the heart of Sagar's railway station area. A place where travelers find comfort, locals find flavor, and everyone finds a home away from home.
          </p>
        </motion.div>
      </section>

      {/* Story + Image */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden orange-glow-sm aspect-video">
              <Image src="/hero.png" alt="Shakti Fast Food Story" fill className="object-cover" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h2 className="section-title">The Shakti Family</h2>
            <p className="text-gray-400 leading-relaxed">
              What started as a dream of serving fresh, affordable food to tired travelers has grown into one of Sagar's most beloved food destinations. Every day, we welcome hundreds of customers — from platform vendors to office-goers, from students to train commuters.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Our secret? We never compromise on freshness. Every momo is hand-crafted, every coffee is freshly brewed, every patty is baked golden. We believe food is love, and we put that love into every bite.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { num: "15+", label: "Years Experience" },
                { num: "500+", label: "Daily Customers" },
                { num: "24+", label: "Menu Items" },
                { num: "4.8★", label: "Average Rating" },
              ].map((s) => (
                <div key={s.label} className="glass-light rounded-xl p-4">
                  <p className="text-2xl font-black gradient-text">{s.num}</p>
                  <p className="text-xs text-gray-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-2">Our Journey</p>
            <h2 className="section-title">15 Years of Flavor</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-red-500 to-transparent" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-orange-500/30">
                      {item.year.slice(2)}
                    </div>
                  </div>
                  <div className="glass-light rounded-xl p-4 flex-1">
                    <p className="text-orange-400 text-xs font-medium">{item.year}</p>
                    <p className="font-bold mb-1">{item.event}</p>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="section-title">Our Core Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: "🌿", title: "Freshness First", desc: "All ingredients sourced fresh daily. No compromises on quality." },
              { icon: "⚡", title: "Speed & Efficiency", desc: "Your food is ready in minutes. We respect your time." },
              { icon: "❤️", title: "Made with Love", desc: "Every dish is prepared with care and passion for good food." },
              { icon: "💰", title: "Affordable Pricing", desc: "Premium taste at prices that won't break the bank." },
              { icon: "🌟", title: "Consistency", desc: "Same great taste, every single time. You can count on us." },
              { icon: "🤝", title: "Community", desc: "We're not just a restaurant — we're part of Sagar's family." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 text-center hover:border-orange-500/20 transition-all"
              >
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4">Ready to Taste the Magic?</h2>
          <p className="text-gray-400 mb-8">Order now and experience what 15 years of passion tastes like.</p>
          <Link href="/menu" className="btn-primary text-lg px-10 py-4">
            🍔 Order Now
          </Link>
        </div>
      </section>
    </div>
  );
}
