"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate
    toast.success("Message sent! We'll get back to you soon 😊");
    setForm({ name: "", phone: "", message: "" });
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-orange-400 text-sm font-medium uppercase tracking-widest mb-2">Get in Touch</p>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-md mx-auto">Have a question, feedback or bulk order inquiry? We'd love to hear from you!</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
            <h2 className="font-bold text-xl mb-4">We're Here For You</h2>

            {[
              {
                icon: "📍",
                title: "Our Location",
                info: "Near Railway Station Platform, Sagar, Madhya Pradesh 470002",
                sub: "Easy to find — right at the station entrance!",
              },
              {
                icon: "📞",
                title: "Phone",
                info: "+91 77777 77777",
                sub: "Available 6 AM – 11 PM, every day",
                href: "tel:+917777777777",
              },
              {
                icon: "🕐",
                title: "Working Hours",
                info: "Monday to Sunday: 6:00 AM – 11:00 PM",
                sub: "Open 365 days a year!",
              },
            ].map((c) => (
              <div key={c.title} className="glass-light rounded-2xl p-5 flex gap-4">
                <div className="text-3xl flex-shrink-0">{c.icon}</div>
                <div>
                  <p className="font-semibold mb-1">{c.title}</p>
                  {c.href ? (
                    <a href={c.href} className="text-orange-400 hover:text-orange-300 font-medium">{c.info}</a>
                  ) : (
                    <p className="text-gray-300 text-sm">{c.info}</p>
                  )}
                  <p className="text-gray-500 text-xs mt-1">{c.sub}</p>
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="glass rounded-2xl overflow-hidden">
              <iframe
                title="Shakti Fast Food Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.0!2d78.7378!3d23.8388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3978c1b1f5557ec3%3A0x45d0b2d73e7c8659!2sSagar%20Railway%20Station!5e0!3m2!1sen!2sin!4v1620000000000"
                className="w-full h-48"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
              <h3 className="font-bold text-lg">Send a Message</h3>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Your Name *</label>
                <input
                  id="contact-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Enter your name"
                  className="input-dark"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Phone Number</label>
                <input
                  id="contact-phone"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  className="input-dark"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Message *</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Type your message here..."
                  className="input-dark resize-none"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 font-bold" style={{ display: "flex" }}>
                {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Sending...</> : "Send Message ✉️"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
