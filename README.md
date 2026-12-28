# ✨ Mini AI Assistant

A simple AI-powered chat application built with **HTML, Tailwind CSS, Vanilla JavaScript, Node.js, and Express**.

The project demonstrates how to integrate Large Language Models (LLMs) into a web application, manage conversation history, switch between AI providers, and build voice interaction features.

## 🚀 Features

- **AI Chat:** Send questions and receive AI-generated answers.
- **Conversation History:** Maintain multi-turn conversations using browser `localStorage`.
- **Multiple AI Providers:** Support for Google Gemini, OpenAI, and Anthropic Claude.
- **Provider Selection:** Choose an available AI provider from the interface.
- **Voice Input:** Convert spoken questions into text using the browser's Speech Recognition API.
- **Voice Output:** Read AI responses aloud using the Speech Synthesis API.
- **New Chat:** Start a fresh conversation and clear saved history.
- **Backend API:** Communicate securely with AI providers through an Express server.
- **Input Validation:** Validate incoming messages on the server.
- **Timeout Handling:** Stop waiting for requests that take too long.
- **Error Handling:** Display helpful error messages when requests fail.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| Tailwind CSS | Styling and responsive layout |
| Vanilla JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API |
| Google Gemini API | AI responses |
| OpenAI API | Alternative AI provider |
| Anthropic API | Alternative AI provider |
| localStorage | Save conversation history |
| Web Speech API | Voice input and output |

## 📁 Project Structure

```text
mini-ai-assistant/
│
├── public/
│   ├── index.html
│   └── script.js
│
├── services/
│   └── ai.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd mini-ai-assistant
```

### 2. Install dependencies

```bash
npm install
```

If you haven't created `package.json` yet, initialize the project and install the required packages:

```bash
npm init -y
npm install express dotenv
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000

DEFAULT_PROVIDER=gemini

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model_id

OPENAI_API_KEY=
OPENAI_MODEL=

ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=
```

Add the API keys for the providers you intend to use.

**Important:** API keys must remain on the backend. Never place them in frontend JavaScript or commit your `.env` file to GitHub.

### 4. Start the application

Development mode:

```bash
npm run dev
```

Or normal mode:

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

## 🔑 Getting API Keys

You can obtain API keys from the following platforms:

- **Google Gemini:** https://aistudio.google.com/
- **OpenAI:** https://platform.openai.com/api-keys
- **Anthropic:** https://console.anthropic.com/

API usage may require billing or have usage limits. API billing is separate from consumer chatbot subscriptions.

## 🎙️ Voice Assistant

The application uses two browser APIs:

### Speech Recognition

Converts the user's voice into text.

```javascript
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;
```

### Speech Synthesis

Converts the AI response into spoken audio.

```javascript
const speech = new SpeechSynthesisUtterance(answer);

speech.lang = "en-US";

speechSynthesis.speak(speech);
```

The language selector supports:

- English (`en-US`)
- French (`fr-FR`)
- Moroccan Arabic (`ar-MA`)

Browser and device support for speech recognition and available speech voices may vary.

## 🧠 Multiple AI Providers

The backend uses a provider adapter architecture:

```javascript
export const providers = {
  gemini: askGemini,
  openai: askOpenAI,
  claude: askClaude
};
```

Each provider has its own API integration, but the frontend communicates with the same Express endpoint:

```text
POST /api/chat
```

This makes it easier to switch providers without rewriting the frontend.

## 🔌 API Endpoint

### POST `/api/chat`

Example request:

```json
{
  "provider": "gemini",
  "messages": [
    {
      "role": "user",
      "content": "Explain JavaScript promises."
    }
  ]
}
```

Example response:

```json
{
  "answer": "A JavaScript Promise represents..."
}
```

The backend validates the request, selects the configured provider, and returns the generated answer.

## 🛡️ Security and Reliability

The project includes:

- Server-side API key management.
- Request body size limits.
- Message validation.
- Conversation length limits.
- Request timeout handling.
- Error handling for unavailable AI services.

AI providers can still return errors such as `429` or `503` when usage limits are reached or their services experience high demand.

## 📚 Learning Objectives

This project is designed to demonstrate:

1. How to connect an application to an LLM API.
2. How to send prompts and receive AI-generated responses.
3. How to manage multi-turn conversation history.
4. How to structure integrations for multiple AI providers.
5. How to implement voice input and output.
6. How to validate requests and handle API errors.
7. How to build an AI-powered feature using a traditional web stack.

## 🔮 Future Improvements

Possible extensions include:

- Streaming AI responses.
- Persistent conversations using PostgreSQL.
- User authentication.
- Conversation management.
- Smart search over application data.
- Improved voice controls.
- Markdown rendering for AI responses.
- Conversation export.

## ⚠️ Notes

- Node.js 20 or later is recommended.
- Tailwind's browser CDN is convenient for prototypes and workshops; use a proper Tailwind build setup for production.
- Speech recognition may require an internet connection and browser permission.
- The application needs at least one valid AI provider API key.
- The current project stores conversation history in the browser, not in a shared database.

## 👨‍💻 Project Purpose

Mini AI Assistant is an educational project for learning how to integrate AI into modern web applications using familiar frontend and backend technologies.

**Built with HTML, Tailwind CSS, JavaScript, Node.js, Express, and AI APIs.**