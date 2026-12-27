const { Router } = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { requireAuth } = require("../middleware/auth.js");
const Resource = require("../models/Resource.js");

const router = Router();
const uploadDir = path.resolve("uploads");
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const allowed = [".pdf", ".doc", ".docx"];
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) return cb(new Error("Only PDF, DOC and DOCX files are allowed."));
    cb(null, true);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { q, semester, category, page = 1, limit = 12 } = req.query;
    const filter = { status: "approved" };
    if (semester) filter.semester = Number(semester);
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    const currentPage = Math.max(1, Number(page));
    const pageSize = Math.min(50, Math.max(1, Number(limit)));
    const [resources, total] = await Promise.all([
      Resource.find(filter).populate("uploadedBy", "name").sort({ createdAt: -1 }).skip((currentPage - 1) * pageSize).limit(pageSize),
      Resource.countDocuments(filter)
    ]);
    res.json({ success: true, resources, pagination: { page: currentPage, limit: pageSize, total, pages: Math.ceil(total / pageSize) } });
  } catch (err) { next(err); }
});

router.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const resources = await Resource.find({ uploadedBy: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, resources });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id).populate("uploadedBy", "name");
    if (!resource || resource.status !== "approved") return res.status(404).json({ success: false, message: "Resource not found." });
    res.json({ success: true, resource });
  } catch (err) { next(err); }
});

router.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Please choose a file." });
    const { title, description, subject, category, semester } = req.body;
    if (!title || !subject || !category || !semester) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "Title, subject, category and semester are required." });
    }
    const resource = await Resource.create({
      title, description, subject, category, semester: Number(semester),
      fileUrl: `/uploads/${req.file.filename}`, fileName: req.file.originalname,
      fileSize: req.file.size, uploadedBy: req.user.id
    });
    res.status(201).json({ success: true, resource });
  } catch (err) { next(err); }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found." });
    if (String(resource.uploadedBy) !== req.user.id && req.user.role !== "admin") return res.status(403).json({ success: false, message: "You cannot delete this resource." });
    await resource.deleteOne();
    res.json({ success: true, message: "Resource deleted." });
  } catch (err) { next(err); }
});

router.post("/:id/download", async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, { $inc: { downloads: 1 } }, { new: true });
    if (!resource || resource.status !== "approved") return res.status(404).json({ success: false, message: "Resource not found." });
    res.json({ success: true, url: resource.fileUrl });
  } catch (err) { next(err); }
});

module.exports = router;
