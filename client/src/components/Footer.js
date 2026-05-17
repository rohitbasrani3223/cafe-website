import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/06 bg-black/40">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black">
                S
              </div>
              <span className="font-bold text-xl">Shakti Fast Food</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Located conveniently near the railway station platform, Shakti Fast Food is Sagar's favorite quick-bite destination. Fresh taste, speedy service, every time.
            </p>
            <div className="flex gap-3">
              <a href="tel:+917777777777" className="btn-primary text-sm py-2 px-5">
                📞 Call Now
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-5">
                📍 Location
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/track", label: "Track Order" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <i className="fa-solid fa-location-dot text-orange-400 mt-0.5"></i>
                <span>Near Railway Station Platform, Sagar, MP</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-phone text-orange-400"></i>
                <a href="tel:+917777777777" className="hover:text-orange-400 transition-colors">+91 77777 77777</a>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-clock text-orange-400"></i>
                <span>Open: 6 AM – 11 PM</span>
              </li>
            </ul>

            {/* Quick Order Combos */}
            <div className="mt-6">
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Quick Combos</h5>
              <div className="space-y-1">
                {["☕ Coffee + Patties — ₹75", "🥟 Momos + Cold Drink — ₹120", "🍜 Maggi Combo — ₹90"].map((combo) => (
                  <p key={combo} className="text-xs text-gray-500">{combo}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/06 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Shakti Fast Food. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-train text-orange-400"></i>
            Railway Station Favorite Since 2010
          </p>
        </div>
      </div>
    </footer>
  );
}
