import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Bookmark from "../models/Bookmark.js";
import Resource from "../models/Resource.js";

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

export default router;
