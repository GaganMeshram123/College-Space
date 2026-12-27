
const {
  generateChatResponse,
  extractResourceSearch,
} = require("../services/geminiService");

const {
  searchResources,
} = require("../services/resourceSearchService");

const chatController = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    // 1. Validate user message
    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long.",
      });
    }

    if (!Array.isArray(history)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history.",
      });
    }

    const safeHistory = history
      .filter(
        (item) =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 2000),
      }));

    // 2. Ask Gemini to understand the user's intent
    const filters = await extractResourceSearch(
      message.trim()
    );

    // 3. If the user wants to find resources
    if (filters.isResourceSearch) {

      // Ask for more details if no useful search filter exists
      if (
        !filters.searchTerm &&
        filters.semester === null &&
        filters.category === null
      ) {
        return res.status(200).json({
          success: true,
          type: "resources",
          reply:
            "Sure! Which subject, semester or type of study material are you looking for?",
          resources: [],
        });
      }

      // Search actual MongoDB resources
      const resources = await searchResources(filters);

      // 4. Return actual database results
      return res.status(200).json({
        success: true,
        type: "resources",
        reply: resources.length
          ? `I found ${resources.length} matching resources for you!`
          : "I couldn't find matching resources. Try another subject or semester.",
        filters,
        resources,
      });
    }

    // 5. Normal CollegeSpace conversation
    const reply = await generateChatResponse(
      safeHistory,
      message.trim()
    );

    return res.status(200).json({
      success: true,
      type: "message",
      reply,
    });

  } catch (error) {
    console.error("Gemini Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your request. Please try again.",
    });
  }
};

module.exports = { chatController };
