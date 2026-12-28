import express from "express";
import dotenv from "dotenv";
import { providers } from "./services/ai.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

// Only expose providers that have configured API keys
function getAvailableProviders() {
  const available = [];

  if (process.env.GEMINI_API_KEY) {
    available.push("gemini");
  }

  if (process.env.OPENAI_API_KEY) {
    available.push("openai");
  }

  if (process.env.ANTHROPIC_API_KEY) {
    available.push("claude");
  }

  return available;
}

// Tell the frontend which providers can be selected
app.get("/api/providers", (req, res) => {
  const available = getAvailableProviders();

  res.json({
    providers: available,
    defaultProvider: process.env.DEFAULT_PROVIDER || "gemini"
  });
});

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { messages, provider } = req.body;

  // Validate provider
  if (
    typeof provider !== "string" ||
    !Object.hasOwn(providers, provider)
  ) {
    return res.status(400).json({
      error: "Invalid AI provider."
    });
  }

  // Validate conversation
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 20
  ) {
    return res.status(400).json({
      error: "Invalid conversation history."
    });
  }

  // Validate every message
  const validMessages = messages.every(message => {
    return (
      message &&
      ["user", "assistant"].includes(message.role) &&
      typeof message.content === "string" &&
      message.content.trim().length > 0 &&
      message.content.length <= 1000
    );
  });

  if (!validMessages) {
    return res.status(400).json({
      error: "One or more messages are invalid."
    });
  }

  // The newest message should come from the user
  if (messages[messages.length - 1].role !== "user") {
    return res.status(400).json({
      error: "The latest message must be from the user."
    });
  }

  // Check that the selected provider has an API key
  if (!getAvailableProviders().includes(provider)) {
    return res.status(400).json({
      error: "This provider is not configured on the server."
    });
  }

  try {
    // Select the provider function
    const askAI = providers[provider];

    // Ask the AI and wait for the answer
    const answer = await askAI(messages);

    // Send the answer to the frontend
    return res.json({ answer });

  } catch (error) {
    console.error("Chat error:", error.message);

    return res.status(502).json({
      error: "The AI service is unavailable. Please try again."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Mini AI Assistant running at http://localhost:${PORT}`);
});