const SYSTEM_PROMPT = `
You are Mini AI Assistant, a helpful educational assistant.

Explain concepts clearly and simply.
Use examples when they help.
When discussing programming, explain the code.
Keep answers organized and avoid unnecessary complexity.
`;

// Helper: send a request and handle errors
async function sendRequest(url, options) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(300000)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("AI provider error:", data);

    throw new Error(
      `AI provider returned status ${response.status}`
    );
  }

  return data;
}

// 1. GEMINI
async function askGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  // Convert our message format into Gemini's format
  const contents = messages.map(message => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [
      {
        text: message.content
      }
    ]
  }));

  const data = await sendRequest(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: SYSTEM_PROMPT
            }
          ]
        },
        contents,
        generationConfig: {
          maxOutputTokens: 500
        }
      })
    }
  );

  const answer = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || "")
    .join("")
    .trim();

  if (!answer) {
    throw new Error("Gemini returned an empty answer.");
  }

  return answer;
}

// 2. OPENAI
async function askOpenAI(messages) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;

  if (!apiKey) {
    throw new Error("OpenAI API key is missing.");
  }

  const data = await sendRequest(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          ...messages
        ],
        max_completion_tokens: 500
      })
    }
  );

  const answer = data.choices?.[0]?.message?.content?.trim();

  if (!answer) {
    throw new Error("OpenAI returned an empty answer.");
  }

  return answer;
}

// 3. CLAUDE
async function askClaude(messages) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL;

  if (!apiKey) {
    throw new Error("Anthropic API key is missing.");
  }

  const data = await sendRequest(
    "https://api.anthropic.com/v1/messages",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2026-10-21"
      },
      body: JSON.stringify({
        model,
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages
      })
    }
  );

  const answer = data.content
    ?.filter(block => block.type === "text")
    .map(block => block.text)
    .join("")
    .trim();

  if (!answer) {
    throw new Error("Claude returned an empty answer.");
  }

  return answer;
}

// The provider object from slide 39
export const providers = {
  gemini: askGemini,
  openai: askOpenAI,
  claude: askClaude
};