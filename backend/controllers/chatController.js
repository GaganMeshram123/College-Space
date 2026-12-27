
const { generateChatResponse } = require("../services/geminiService");

const chatController = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    // Validate message
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long. Maximum 2000 characters.",
      });
    }

    // Validate conversation history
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

    const reply = await generateChatResponse(
      safeHistory,
      message.trim()
    );

    return res.status(200).json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("Gemini Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate AI response. Please try again.",
    });
  }
};

module.exports = { chatController };
