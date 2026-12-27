const { Router } = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User.js");
const createToken = require("../utils/createToken.js");
const { requireAuth } = require("../middleware/auth.js");

const router = Router();

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, college, department, semester } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "Name, email and password are required." });
    if (password.length < 8) return res.status(400).json({ success: false, message: "Password must be at least 8 characters." });
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email: normalizedEmail, password: hashed, college, department, semester: Number(semester) || 1 });
    res.status(201).json({ success: true, token: createToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role, semester: user.semester } });
  } catch (err) { next(err); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ success: false, message: "Invalid email or password." });
    res.json({ success: true, token: createToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role, semester: user.semester } });
  } catch (err) { next(err); }
});

router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    res.json({ success: true, user });
  } catch (err) { next(err); }
});

module.exports = router;
