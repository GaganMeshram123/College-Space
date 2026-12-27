const { Router } = require("express");
const { requireAuth } = require("../middleware/auth.js");
const Bookmark = require("../models/Bookmark.js");
const Resource = require("../models/Resource.js");

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).populate({ path: "resource", populate: { path: "uploadedBy", select: "name" } }).sort({ createdAt: -1 });
    res.json({ success: true, resources: bookmarks.map(b => b.resource).filter(Boolean) });
  } catch (err) { next(err); }
});

router.post("/:resourceId", async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.resourceId);
    if (!resource) return res.status(404).json({ success: false, message: "Resource not found." });
    await Bookmark.updateOne({ user: req.user.id, resource: resource._id }, { $setOnInsert: { user: req.user.id, resource: resource._id } }, { upsert: true });
    res.json({ success: true, message: "Bookmark saved." });
  } catch (err) { next(err); }
});

router.delete("/:resourceId", async (req, res, next) => {
  try {
    await Bookmark.deleteOne({ user: req.user.id, resource: req.params.resourceId });
    res.json({ success: true, message: "Bookmark removed." });
  } catch (err) { next(err); }
});

module.exports = router;
