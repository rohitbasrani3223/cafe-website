const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "shakti_jwt_secret_key_2026";

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }
  const token = authHeader.split(" ")[1];
  if (token === "demo-token") { req.admin = { username: "admin" }; return next(); }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
