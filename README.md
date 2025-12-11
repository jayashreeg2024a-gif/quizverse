# QuizVerse 🚀

**QuizVerse** is a modern, real-time multiplayer quiz platform powered by AI. It allows users to generate quizzes instantly from topics, text, or PDFs, and host live sessions where players can join and compete in real-time.

![QuizVerse Dashboard](./frontend/assets/dashboard-preview.png)
*(Note: Add a screenshot of your dashboard here)*

## ✨ Key Features

-   **🧠 AI-Powered Quiz Generation**:
    -   **By Topic**: Enter any subject (e.g., "Quantum Physics") and get a tailored quiz instantly.
    -   **By Text**: Paste study notes or articles to generate relevant questions.
    -   **By PDF**: Upload a document to extract questions (Backend support included).
-   **⚡ Real-Time Multiplayer**:
    -   Seamless Socket.io integration for live gameplay.
    -   Host controls (Start Quiz, Next Question).
    -   Live Leaderboard updates after every question.
-   **🎨 Premium UI/UX**:
    -   Sleek "Glassmorphism" design with dark/light mode aesthetics.
    -   Interactive Dashboard with stats and activity tracking.
-   **📊 Detailed Analytics**:
    -   Post-quiz performance breakdown.
    -   Strengths & Weaknesses analysis.
    -   Actionable feedback for improvement.
-   **🔐 Secure Authentication**:
    -   JWT-based user sessions.
    -   Secure password hashing with Bcrypt.

## 🛠️ Tech Stack

-   **Frontend**: HTML5, Vanilla JavaScript (ES6+), CSS3 (Variables & Glassmorphism), FontAwesome.
-   **Backend**: Node.js, Express.js.
-   **Real-Time**: Socket.io.
-   **Database**: MongoDB (with **In-Memory Fallback** for local dev without DB).
-   **AI Engine**: OpenAI API (GPT-3.5/4o integration).

## 🚀 Getting Started

### Prerequisites
-   [Node.js](https://nodejs.org/) (v14 or higher)
-   git (optional, for cloning)

### Installation

1.  **Clone the repository** (or download source):
    ```bash
    git clone https://github.com/your-username/quizverse.git
    cd quizverse
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a `.env` file in the root directory:
    ```env
    PORT=4000
    MONGO_URI=mongodb://localhost:27017/quizverse  # Optional: App runs without it
    JWT_SECRET=your_super_secret_key_123
    OPENAI_API_KEY=sk-your-openai-api-key         # Required for AI features
    ```

4.  **Run the Server**:
    ```bash
    node server.js
    ```
    *You should see:* `🚀 Backend running at http://localhost:4000`

5.  **Access the App**:
    Open [http://localhost:4000](http://localhost:4000) in your browser.

## 🎮 How to Play

1.  **Sign Up/Login**: Create an account to access the dashboard.
2.  **Create a Quiz**:
    -   Go to **Create Quiz**.
    -   Choose **Topic** (AI) or **Manual**.
    -   Click **Generate**.
3.  **Host a Game**:
    -   Go to **My Quizzes**, select a quiz, and click **Host**.
    -   Share the **Room Code** with friends.
4.  **Join a Game**:
    -   Friends enter the **Room Code** on the home page or lobby.
    -   Watch the leaderboard climb!

## 📂 Project Structure

```
├── src/
│   ├── config/         # DB & Environment config
│   ├── controllers/    # API Controllers (Auth, Quiz)
│   ├── frontend/       # Client-side code
│   │   ├── css/        # Global styles
│   │   ├── js/         # View logic (Dashboard, Lobby, Game)
│   │   └── index.html  # Main entry point
│   ├── models/         # Database Schemas (User, Quiz)
│   ├── routes/         # API Routes
│   ├── services/       # AI & Socket services
│   └── server.js       # App entry point
└── package.json
```

## 🤝 Contributing

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---
*Built with ❤️ for the Hackathon*
