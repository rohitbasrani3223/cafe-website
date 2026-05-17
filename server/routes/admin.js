const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "shakti_jwt_secret_key_2026";

// Default admin credentials (hash of "shakti123")
const DEFAULT_ADMIN = {
  username: "admin",
  passwordHash: bcrypt.hashSync("shakti123", 10),
};

// POST /api/admin/login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Username and password required" });

  // Check against env or default
  const adminUser = process.env.ADMIN_USERNAME || DEFAULT_ADMIN.username;
  const adminPass = process.env.ADMIN_PASSWORD || "shakti123";

  if (username !== adminUser) return res.status(401).json({ message: "Invalid credentials" });

  const validPass = password === adminPass || await bcrypt.compare(password, DEFAULT_ADMIN.passwordHash);
  if (!validPass) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ username, role: "admin" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, message: "Login successful", admin: { username, role: "admin" } });
});

// POST /api/admin/change-password
router.post("/change-password", require("../middleware/auth"), async (req, res) => {
  // In production, update in DB; here just validate
  res.json({ message: "Password change functionality requires database setup" });
});

module.exports = router;
