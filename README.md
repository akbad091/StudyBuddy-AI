# 📚 StudyBuddy AI

**Your personal AI-powered study assistant.**

StudyBuddy AI is a simple chatbot that helps students understand lessons, explore new topics, and get answers to their study questions using Artificial Intelligence.

Built with **HTML, CSS, JavaScript, Node.js, Express, and the Gemini API**, this project demonstrates how to integrate an LLM (Large Language Model) into a simple web application.

---

## ✨ Features

- 💬 **AI Chat:** Ask questions and receive AI-generated answers.
- 🎓 **Study Assistant:** Get simple explanations of educational topics.
- ⚡ **Real-time Requests:** Send questions and receive responses through an API.
- 🎨 **Simple Interface:** Clean and beginner-friendly chat design.
- 🔒 **Secure API Key Handling:** The API key stays on the backend, not in frontend JavaScript.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Application styling |
| JavaScript | Frontend interactions |
| Node.js | Backend runtime |
| Express.js | Backend server and API |
| Gemini API | AI-generated responses |
| dotenv | Environment variable management |

---

## 📁 Project Structure

```text
StudyBuddy-AI/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run StudyBuddy AI on your computer.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project folder:

```bash
cd StudyBuddy-AI
```

### 2. Install dependencies

Make sure you have Node.js 18 or newer installed.

Run:

```bash
npm install
```

### 3. Configure your API key

Create a `.env` file in the root directory.

Add your AI provider's API configuration:

```env
PORT=3000
LLM_API_KEY=your_api_key_here
LLM_MODEL=your_model_name
LLM_API_URL=your_api_endpoint
```

You can obtain a Gemini API key from:

[Google AI Studio](https://aistudio.google.com/apikey)

Use a model and endpoint supported by your chosen provider.

### 4. Start the application

```bash
npm start
```

### 5. Open the application

Visit:

[http://localhost:3000](http://localhost:3000)

That's it! 🎉 You can now start chatting with StudyBuddy AI.

---

## 🔐 Important: Protect Your API Key

Never upload your `.env` file or API key to GitHub.

Create a `.gitignore` file in your project root and add:

```gitignore
node_modules/
.env
```

If you accidentally publish an API key, revoke it and generate a new one.

---

## 🧠 How It Works

StudyBuddy AI uses a simple client-server architecture:

1. The student enters a question in the chat interface.
2. JavaScript sends the question to the Express backend.
3. The backend sends the question to the AI API.
4. The AI generates a response.
5. The backend returns the answer to the frontend.
6. The answer appears in the chat interface.

```text
Student
   |
   v
HTML / CSS / JavaScript
   |
   v
Express Backend
   |
   v
Gemini API
   |
   v
AI Response
   |
   v
Chat Interface
```

---

## 🎯 Learning Objectives

This project is also a practical introduction to building AI-powered applications.

By exploring this project, you can learn how to:

- Build a chatbot interface using HTML, CSS, and JavaScript.
- Create a backend using Node.js and Express.
- Send and receive HTTP requests using `fetch()`.
- Connect an application to an LLM API.
- Write system prompts to customize AI behavior.
- Debug and improve an AI-powered application.

---

## 💡 Ideas for Improvements

Want to take StudyBuddy AI further? Here are some ideas:

- [ ] Add a Clear Chat button.
- [ ] Add a typing animation while the AI responds.
- [ ] Allow users to choose the assistant's personality.
- [ ] Add a dark mode.
- [ ] Add conversation history.
- [ ] Add a feature that generates quizzes.
- [ ] Add a feature that summarizes lessons.

Feel free to experiment and make it your own!

## 👨‍💻 Author

**Hassan Akbad**

Built as a practical project for the workshop:

**Building with AI: From Coding Assistants to AI Features**

---

⭐ If you find this project useful, consider giving the repository a star!

**Happy coding! 🚀**