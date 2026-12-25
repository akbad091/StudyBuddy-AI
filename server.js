
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Receive a question and ask the AI
app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || !question.trim()) {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    if (
      !process.env.LLM_API_KEY ||
      !process.env.LLM_MODEL ||
      !process.env.LLM_API_URL ||
      process.env.LLM_API_KEY === "your_api_key_here"
    ) {
      return res.status(500).json({
        error: "Please configure your AI API settings in the .env file."
      });
    }

    const response = await fetch(process.env.LLM_API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.LLM_API_KEY}`
      },

      body: JSON.stringify({
        model: process.env.LLM_MODEL,

        messages: [
          {
            role: "system",
            content: "You are a friendly study assistant. Explain topics clearly and simply. Help students understand rather than just memorize."
          },
          {
            role: "user",
            content: question
          }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("AI API error:", data);

      return res.status(502).json({
        error: "The AI service could not answer. Check your API settings."
      });
    }

    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        error: "The AI returned an empty answer."
      });
    }

    res.json({ answer });

  } catch (error) {
    console.error("Server error:", error);

    res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
});

// Start the server
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
