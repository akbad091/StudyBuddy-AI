
const chat = document.getElementById("chat");
const questionInput = document.getElementById("question");
const sendBtn = document.getElementById("sendBtn");
const statusText = document.getElementById("status");

// Display a message in the chat
function addMessage(text, sender) {
  const message = document.createElement("div");

  message.classList.add("message");

  if (sender === "user") {
    message.classList.add("user-message");
  } else {
    message.classList.add("ai-message");
  }

  message.textContent = text;

  chat.appendChild(message);

  chat.scrollTop = chat.scrollHeight;
}

// Send the question to the backend
async function sendMessage() {
  const question = questionInput.value.trim();

  if (!question) {
    return;
  }

  // Display the student's question
  addMessage(question, "user");

  questionInput.value = "";
  sendBtn.disabled = true;
  statusText.textContent = "AI is thinking...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        question: question
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    // Display the AI answer
    addMessage(data.answer, "ai");

  } catch (error) {
    addMessage(error.message, "ai");

  } finally {
    statusText.textContent = "";
    sendBtn.disabled = false;
    questionInput.focus();
  }
}

// Send button click
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
questionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});
