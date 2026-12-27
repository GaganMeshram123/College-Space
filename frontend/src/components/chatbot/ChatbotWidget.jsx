
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  MessageCircle,
  Loader2,
  Trash2,
} from "lucide-react";

const suggestions = [
  "What is CollegeSpace?",
  "How can I upload study materials?",
  "How do I find semester-wise notes?",
  "How do bookmarks work?",
];

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey there! 👋 Welcome to CollegeSpace. I'm your AI assistant. I can help you explore the platform and find study materials.",
      resources: [],
    },
  ]);

  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMessage = (text || input).trim();

    if (!userMessage || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: userMessage },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: messages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to get response.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          resources: data.resources || [],
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm having trouble connecting right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Hello again! 👋 How can I help you explore CollegeSpace?",
      },
    ]);
  };

  return (
    <>
      {/* Floating Chatbot Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open CollegeSpace AI assistant"
          className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-300 transition hover:scale-105 hover:bg-indigo-700"
        >
          <MessageCircle size={28} />

          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-green-500">
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[100] flex h-[min(620px,calc(100dvh-40px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-indigo-600 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <Bot size={25} />
              </div>

              <div>
                <h3 className="font-semibold">
                  CollegeSpace AI
                </h3>

                <p className="flex items-center gap-1.5 text-xs text-indigo-100">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Your personal study assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={clearChat}
                title="Clear chat"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <Trash2 size={18} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user"
                      ? "rounded-br-sm bg-indigo-600 text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700 shadow-sm"
                    }`}
                >
                  {message.role === "assistant" && (
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                      <Sparkles size={13} />
                      CollegeSpace AI
                    </div>
                  )}

                  {message.content}

                  {/* Display MongoDB resources */}
                  {message.resources?.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {message.resources.map((resource) => (
                        <div
                          key={resource._id}
                          className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                        >
                          <div className="flex items-start gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                              📄
                            </div>

                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-semibold text-slate-800">
                                {resource.title}
                              </h4>

                              <p className="mt-1 text-xs text-slate-500">
                                {resource.subject} · Semester {resource.semester}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {resource.category} · {resource.fileName}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex gap-2">
                            <a
                              href={`${API_URL}${resource.fileUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-700"
                            >
                              View / Download ↗
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Loader2 size={17} className="animate-spin text-indigo-600" />
                AI is thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="border-t border-slate-100 bg-white px-4 pt-3">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                SUGGESTED QUESTIONS
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((question) => (
                  <button
                    key={question}
                    disabled={loading}
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about CollegeSpace..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-800 outline-none transition focus:ring-2 focus:ring-indigo-200"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="bg-white pb-2 text-center text-[10px] text-slate-400">
            Powered by Gemini AI
          </div>
        </div>
      )}
    </>
  );
}

export default ChatbotWidget;
