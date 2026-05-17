// =====================================================
// SHAKTI FAST FOOD — REAL MENU DATA (from actual menu card)
// =====================================================

export const menuData = [
  // ---- CHAI ----
  { id: 101, name: "Masala Chai", category: "Chai", price: 5, image: "/chai-snacks.png", isVeg: true, description: "Classic Indian masala tea with ginger and cardamom", rating: 4.9, popular: true, badge: "₹5 Only!" },
  { id: 102, name: "Special Kadak Chai", category: "Chai", price: 10, image: "/chai-snacks.png", isVeg: true, description: "Extra strong kadak chai, traveler's favorite", rating: 4.8, popular: true },

  // ---- COFFEE ----
  { id: 201, name: "Coffee", category: "Coffee", price: 15, image: "/coffee.png", isVeg: true, description: "Hot and aromatic coffee brewed fresh", rating: 4.6, popular: false },
  { id: 202, name: "Black Coffee", category: "Coffee", price: 15, image: "/coffee.png", isVeg: true, description: "Rich black coffee for the purists", rating: 4.5 },
  { id: 203, name: "Creamy Cold Coffee", category: "Coffee", price: 50, image: "/coffee.png", isVeg: true, description: "Chilled blended coffee with fresh cream on top", rating: 4.9, popular: true, badge: "Best Seller" },

  // ---- PATTIES ----
  { id: 301, name: "Plain Patties", category: "Patties", price: 20, image: "/patties.png", isVeg: true, description: "Flaky puff pastry patties, hot and crispy", rating: 4.6 },
  { id: 302, name: "Masala Patties", category: "Patties", price: 40, image: "/patties.png", isVeg: true, description: "Spiced potato masala inside golden pastry", rating: 4.7, popular: true },
  { id: 303, name: "Special Paneer/Cheese Patties", category: "Patties", price: 60, image: "/patties.png", isVeg: true, description: "Premium paneer and cheese stuffed patties", rating: 4.8, popular: true, badge: "Chef's Pick" },

  // ---- FRIES ----
  { id: 401, name: "Finger Chips", category: "Fries", price: 50, image: "/sandwich-fries.png", isVeg: true, description: "Classic golden crispy finger chips with dip", rating: 4.5, popular: true },
  { id: 402, name: "Potato Twister", category: "Fries", price: 60, image: "/sandwich-fries.png", isVeg: true, description: "Spiral twisted potato on a stick, crispy outside", rating: 4.7, popular: true, badge: "Trending" },
  { id: 403, name: "Peri Peri Fries", category: "Fries", price: 70, image: "/sandwich-fries.png", isVeg: true, description: "Spicy peri peri seasoned fries with sauce", rating: 4.8 },

  // ---- SANDWICH ----
  { id: 501, name: "Masala Sandwich", category: "Sandwich", price: 40, image: "/sandwich-fries.png", isVeg: true, description: "Spiced vegetable masala in toasted bread", rating: 4.5 },
  { id: 502, name: "Cheese Chutney Sandwich", category: "Sandwich", price: 60, image: "/sandwich-fries.png", isVeg: true, description: "Melted cheese with green chutney, toasted crispy", rating: 4.7, popular: true },
  { id: 503, name: "Vegetable Sandwich", category: "Sandwich", price: 70, image: "/sandwich-fries.png", isVeg: true, description: "Fresh vegetables with spices in grilled bread", rating: 4.4 },
  { id: 504, name: "Bombay Katcha Sandwich", category: "Sandwich", price: 80, image: "/sandwich-fries.png", isVeg: true, description: "Mumbai-style raw chutney sandwich with bhujia", rating: 4.6, popular: true },
  { id: 505, name: "Paneer Masala Sandwich", category: "Sandwich", price: 80, image: "/sandwich-fries.png", isVeg: true, description: "Spicy paneer masala in grilled sandwich", rating: 4.7 },
  { id: 506, name: "Tandoori Sandwich", category: "Sandwich", price: 80, image: "/sandwich-fries.png", isVeg: true, description: "Tandoori spiced sandwich with mayo", rating: 4.6 },
  { id: 507, name: "Pizza Cheese Sandwich", category: "Sandwich", price: 80, image: "/sandwich-fries.png", isVeg: true, description: "Pizza sauce with loads of cheese — Chef Special!", rating: 4.8, badge: "Chef Special" },
  { id: 508, name: "Butter Cheese Sandwich (3 Layer)", category: "Sandwich", price: 100, image: "/sandwich-fries.png", isVeg: true, description: "3-layer loaded butter cheese sandwich — pure indulgence", rating: 4.9, popular: true, badge: "🔥 Hot" },

  // ---- SWEET CORN ----
  { id: 601, name: "Sweet Corn", category: "Sweet Corn", price: 30, image: "/chai-snacks.png", isVeg: true, description: "Steamed sweet corn with butter and salt", rating: 4.5 },
  { id: 602, name: "Masala Sweet Corn", category: "Sweet Corn", price: 50, image: "/chai-snacks.png", isVeg: true, description: "Sweet corn tossed with spicy masala and lemon", rating: 4.7, popular: true },
  { id: 603, name: "Crispy Corn", category: "Sweet Corn", price: 70, image: "/chai-snacks.png", isVeg: true, description: "Deep-fried crispy corn with masala coating", rating: 4.8, popular: true, badge: "Crispy!" },

  // ---- MAGGI ----
  { id: 701, name: "Plain Maggi", category: "Maggi", price: 40, image: "/maggi.png", isVeg: true, description: "Full plate of classic Maggi noodles with masala", rating: 4.5 },
  { id: 702, name: "Double Masala Maggi", category: "Maggi", price: 50, image: "/maggi.png", isVeg: true, description: "Extra masala packed Maggi — for the spice lovers", rating: 4.6, popular: true },
  { id: 703, name: "Vegetable Maggi", category: "Maggi", price: 60, image: "/maggi.png", isVeg: true, description: "Maggi noodles loaded with fresh vegetables", rating: 4.7 },
  { id: 704, name: "Cheese Maggi", category: "Maggi", price: 70, image: "/maggi.png", isVeg: true, description: "Creamy Maggi with melted cheese on top", rating: 4.8, popular: true, badge: "Fan Fav" },
  { id: 705, name: "Cheese Corn Maggi", category: "Maggi", price: 80, image: "/maggi.png", isVeg: true, description: "Maggi with cheese and sweet corn — combo magic", rating: 4.8 },
  { id: 706, name: "Punjabi Tadka Maggi", category: "Maggi", price: 100, image: "/maggi.png", isVeg: true, description: "Full-plate Punjabi style Maggi with desi tadka", rating: 4.9, popular: true, badge: "Premium" },

  // ---- MOMOS ----
  { id: 801, name: "Veg Steam Momos (Full)", category: "Momos", price: 50, halfPrice: 30, image: "/momos.png", isVeg: true, description: "Steamed veg dumplings — Full plate", rating: 4.8, popular: true },
  { id: 802, name: "Paneer Steam Momos (Full)", category: "Momos", price: 70, halfPrice: 40, image: "/momos.png", isVeg: true, description: "Premium paneer stuffed steam momos", rating: 4.9, popular: true, badge: "🔥 Hot" },
  { id: 803, name: "Veg Fried Momos (Full)", category: "Momos", price: 70, halfPrice: 40, image: "/momos.png", isVeg: true, description: "Crispy fried veg momos with dipping sauce", rating: 4.7, popular: true },
  { id: 804, name: "Paneer Fried Momos (Full)", category: "Momos", price: 80, halfPrice: 50, image: "/momos.png", isVeg: true, description: "Fried paneer momos — crispy outside, rich inside", rating: 4.9, popular: true, badge: "Best Seller" },
];

export const categories = ["All", "Chai", "Coffee", "Patties", "Fries", "Sandwich", "Sweet Corn", "Maggi", "Momos"];

// Food ticker items (for marquee)
export const tickerItems = [
  "☕ Masala Chai ₹5",
  "🥟 Veg Steam Momos ₹50",
  "🍜 Plain Maggi ₹40",
  "🥐 Plain Patties ₹20",
  "🍟 Finger Chips ₹50",
  "🥪 Masala Sandwich ₹40",
  "🌽 Sweet Corn ₹30",
  "🧀 Cheese Maggi ₹70",
  "☕ Special Kadak Chai ₹10",
  "🥟 Paneer Fried Momos ₹80",
  "🌀 Potato Twister ₹60",
  "🔥 Punjabi Tadka Maggi ₹100",
  "🍔 3-Layer Butter Cheese Sandwich ₹100",
  "🌶️ Peri Peri Fries ₹70",
  "🥐 Paneer/Cheese Patties ₹60",
  "🥛 Cold Coffee ₹50",
];

// Floating pill items (for hero)
export const pillItems = [
  { label: "Masala Chai", price: "₹5", emoji: "☕" },
  { label: "Momos", price: "₹50", emoji: "🥟" },
  { label: "Maggi", price: "₹40", emoji: "🍜" },
  { label: "Patties", price: "₹20", emoji: "🥐" },
  { label: "Cold Coffee", price: "₹50", emoji: "🥛" },
  { label: "Fries", price: "₹50", emoji: "🍟" },
  { label: "Sandwich", price: "₹40", emoji: "🥪" },
  { label: "Kadak Chai", price: "₹10", emoji: "☕" },
  { label: "Sweet Corn", price: "₹30", emoji: "🌽" },
];
