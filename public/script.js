const chatForm = document.querySelector("#chat-form");
const messageInput = document.querySelector("#message-input");
const chatMessages = document.querySelector("#chat-messages");

const sendButton = document.querySelector("#send-button");
const micButton = document.querySelector("#mic-button");

const providerSelect = document.querySelector("#provider");
const newChatButton = document.querySelector("#new-chat-button");

const statusText = document.querySelector("#status");
const voiceOutputCheckbox = document.querySelector("#voice-output");

const STORAGE_KEY = "mini-ai-chat-history";

let messages = [];
let isLoading = false;

// --------------------------------
// 1. LOAD AND SAVE CONVERSATION
// --------------------------------

function loadMessages() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(message => {
      return (
        message &&
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string"
      );
    }).slice(-20);

  } catch (error) {
    console.error("Could not load history:", error);
    return [];
  }
}

function saveMessages() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(messages.slice(-20))
  );
}

// --------------------------------
// 2. DISPLAY MESSAGES
// --------------------------------

function addMessageToUI(role, content) {
  const wrapper = document.createElement("div");

  const bubble = document.createElement("div");

  const isUser = role === "user";

  wrapper.className = isUser
    ? "flex justify-end"
    : "flex justify-start";

  bubble.className = isUser
    ? "max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-3"
    : "max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-800 px-4 py-3";

  const label = document.createElement("p");

  label.className = "mb-1 text-xs font-semibold";

  label.textContent = isUser
    ? "You"
    : "Mini AI Assistant";

  const text = document.createElement("p");

  text.className = "whitespace-pre-wrap text-sm leading-6";
  text.textContent = content;

  bubble.append(label, text);
  wrapper.appendChild(bubble);

  chatMessages.appendChild(wrapper);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderMessages() {
  chatMessages.replaceChildren();

  if (messages.length === 0) {
    addMessageToUI(
      "assistant",
      "Hello! I'm your AI assistant. Ask me anything about programming, technology, or learning."
    );

    return;
  }

  messages.forEach(message => {
    addMessageToUI(message.role, message.content);
  });
}

// --------------------------------
// 3. LOAD AVAILABLE AI PROVIDERS
// --------------------------------

async function loadProviders() {
  try {
    const response = await fetch("/api/providers");

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Could not load providers.");
    }

    providerSelect.replaceChildren();

    if (data.providers.length === 0) {
      const option = document.createElement("option");

      option.value = "";
      option.textContent = "No API keys configured";

      providerSelect.appendChild(option);
      sendButton.disabled = true;

      statusText.textContent =
        "Configure at least one API key in your .env file.";

      return;
    }

    data.providers.forEach(provider => {
      const option = document.createElement("option");

      option.value = provider;
      option.textContent =
        provider.charAt(0).toUpperCase() + provider.slice(1);

      providerSelect.appendChild(option);
    });

    const preferred = data.defaultProvider;

    if (data.providers.includes(preferred)) {
      providerSelect.value = preferred;
    } else {
      providerSelect.value = data.providers[0];
    }

    sendButton.disabled = false;

  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not load AI providers.";
    sendButton.disabled = true;
  }
}

// --------------------------------
// 4. VOICE OUTPUT
// --------------------------------

function speakAnswer(text) {
  if (!("speechSynthesis" in window)) {
    statusText.textContent =
      "Speech output is not supported in this browser.";

    return;
  }

  // Stop any previous speech
  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}

// --------------------------------
// 5. SEND MESSAGE TO THE AI
// --------------------------------

async function sendMessage(question) {
  const cleanQuestion = question.trim();

  if (!cleanQuestion || isLoading) return;

  if (!providerSelect.value) {
    statusText.textContent = "Select an AI provider first.";
    return;
  }

  if (cleanQuestion.length > 1000) {
    statusText.textContent =
      "Your message must be 1000 characters or fewer.";

    return;
  }

  isLoading = true;

  sendButton.disabled = true;
  micButton.disabled = true;

  statusText.textContent = "Thinking...";

  // Add user message to history
  messages.push({
    role: "user",
    content: cleanQuestion
  });

  messages = messages.slice(-20);

  saveMessages();
  renderMessages();

  messageInput.value = "";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        provider: providerSelect.value,
        messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Something went wrong."
      );
    }

    // Save AI response
    messages.push({
      role: "assistant",
      content: data.answer
    });

    messages = messages.slice(-20);

    saveMessages();
    renderMessages();

    statusText.textContent = "Ready";

    // Read answer aloud if enabled
    if (voiceOutputCheckbox.checked) {
      speakAnswer(data.answer);
    }

  } catch (error) {
    console.error("Chat error:", error);

    addMessageToUI(
      "assistant",
      "Sorry, I couldn't get an answer. Please try again."
    );

    statusText.textContent = error.message;

  } finally {
    isLoading = false;

    sendButton.disabled = false;
    micButton.disabled = false;

    messageInput.focus();
  }
}

// --------------------------------
// 6. FORM EVENTS
// --------------------------------

chatForm.addEventListener("submit", event => {
  event.preventDefault();

  sendMessage(messageInput.value);
});

// --------------------------------
// 7. NEW CHAT
// --------------------------------

newChatButton.addEventListener("click", () => {
  messages = [];

  localStorage.removeItem(STORAGE_KEY);

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  renderMessages();

  statusText.textContent = "New conversation started.";
});

// --------------------------------
// 8. VOICE INPUT
// --------------------------------

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    statusText.textContent = "Listening...";
    micButton.disabled = true;
  };

  recognition.onresult = event => {
    const transcript =
      event.results[0][0].transcript;

    messageInput.value = transcript;

    sendMessage(transcript);
  };

  recognition.onerror = event => {
    statusText.textContent =
      `Voice input error: ${event.error}`;

    micButton.disabled = false;
  };

  recognition.onend = () => {
    micButton.disabled = false;
  };

  micButton.addEventListener("click", () => {
    if (!isLoading) {
      recognition.start();
    }
  });

} else {
  micButton.disabled = true;
  micButton.title = "Voice input is not supported in this browser.";
}

// --------------------------------
// 9. INITIALIZE APPLICATION
// --------------------------------

messages = loadMessages();

renderMessages();

loadProviders();