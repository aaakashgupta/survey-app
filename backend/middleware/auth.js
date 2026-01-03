const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "SECRET123";
function auth(req, res, next) {
  try {
    const token = req.header("x-auth-token") || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No auth token" });
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) { res.status(401).json({ msg: "Token invalid" }); }
}
function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ msg: "Admins only" });
  next();
}
module.exports = { auth, adminOnly };
