
const Resource = require("../models/Resource");

async function searchResources(filters) {
  const {
    searchTerm,
    semester,
    category,
  } = filters;

  const query = {
    status: "approved",
  };

  // Search title, subject and description
  if (searchTerm) {
    const safeTerm = searchTerm.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const regex = new RegExp(safeTerm, "i");

    query.$or = [
      { title: regex },
      { subject: regex },
      { description: regex },
    ];
  }

  // Filter by semester
  if (semester !== null) {
    query.semester = semester;
  }

  // Filter by category
  if (category !== null) {
    query.category = category;
  }

  const resources = await Resource.find(query)
    .select(
      "title description subject category semester fileUrl fileName fileSize downloads createdAt"
    )
    .sort({ downloads: -1, createdAt: -1 })
    .limit(10)
    .lean();

  return resources;
}

module.exports = { searchResources };
