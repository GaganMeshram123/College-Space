const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, trim: true, maxlength: 1500, default: "" },
  subject: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ["Notes", "Assignments", "Previous Year Papers", "Practical Files", "Other"] },
  semester: { type: Number, required: true, min: 1, max: 8 },
  fileUrl: { type: String, required: true },
  fileName: { type: String, required: true },
  fileSize: { type: Number, default: 0 },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  downloads: { type: Number, default: 0 },
  status: { type: String, enum: ["approved", "pending", "rejected"], default: "approved" }
}, { timestamps: true });

resourceSchema.index({ title: "text", description: "text", subject: "text" });
module.exports = mongoose.model("Resource", resourceSchema);
