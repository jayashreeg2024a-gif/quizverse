// src/server.js
require("dotenv").config();

console.log("🔑 OPENAI KEY LOADED:", process.env.OPENAI_API_KEY ? "YES" : "NO");

const http = require("http");
const app = require("./app");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 4000;

// Create server
const server = http.createServer(app);

// Initialize socket.io
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

console.log("⚡ Socket.IO initialized");


// ------------------------------------------
// ACTIVE ROOM STORAGE
// ------------------------------------------
let activeRooms = {};  
// room structure:
// {
//   players: { socketId: { name, score, streak }},
//   questions: [],
//   currentIndex: 0,
//   answersOpen: true/false
// }


// ------------------------------------------
// SOCKET.IO ENGINE
// ------------------------------------------
io.on("connection", (socket) => {
  console.log(`🟢 Socket connected: ${socket.id}`);

  socket.emit("connectionSuccess", {
    message: "Socket connection OK",
    socketId: socket.id,
  });

  // --------------------------------------
  // JOIN ROOM
  // --------------------------------------
  socket.on("joinRoom", ({ roomId, playerName }) => {
    socket.join(roomId);

    if (!activeRooms[roomId]) {
      activeRooms[roomId] = {
        players: {},
        questions: [],
        currentIndex: 0,
        answersOpen: false,
      };
    }

    activeRooms[roomId].players[socket.id] = {
      name: playerName,
      score: 0,
      streak: 0,
    };

    console.log(`👤 ${playerName} joined room ${roomId}`);

    io.to(roomId).emit("playerJoined", {
      playerName,
      players: activeRooms[roomId].players,
    });
  });

  // --------------------------------------
  // HOST STARTS QUIZ
  // --------------------------------------
  socket.on("startQuiz", ({ roomId, questions }) => {
    const room = activeRooms[roomId];
    if (!room) return;

    room.questions = questions;
    room.currentIndex = 0;
    room.answersOpen = true;

    console.log(`🚀 Quiz started in ${roomId} with ${questions.length} questions`);

    const firstQ = room.questions[0];
    io.to(roomId).emit("newQuestion", {
      index: 1,
      total: room.questions.length,
      ...firstQ,
    });
  });

  // --------------------------------------
  // HOST SENDS MANUAL QUESTION
  // --------------------------------------
  socket.on("sendQuestion", ({ roomId, question }) => {
    const room = activeRooms[roomId];
    if (!room) return;

    room.answersOpen = true;
    io.to(roomId).emit("newQuestion", question);
  });

  // ------------------- TIMER SYSTEM -------------------
socket.on("startTimer", ({ roomId, duration }) => {
  const room = activeRooms[roomId];
  if (!room) return;

  let timeLeft = duration;
  room.answersOpen = true;  // allow answers while timer is running

  console.log(`⏳ Timer started for room ${roomId}: ${duration}s`);

  // Send initial tick
  io.to(roomId).emit("timerTick", { timeLeft });

  const interval = setInterval(() => {
    timeLeft--;

    // Update UI
    io.to(roomId).emit("timerTick", { timeLeft });

    if (timeLeft <= 0) {
      clearInterval(interval);
      room.answersOpen = false;

      console.log(`⛔ Time’s up for room ${roomId}`);
      io.to(roomId).emit("timerEnd");

      // ⭐ AUTO-NEXT QUESTION LOGIC
      const nextIndex = room.currentIndex + 1;

      if (nextIndex >= room.questions.length) {
        // Quiz finished
        io.to(roomId).emit("quizEnded", {
          message: "Quiz Completed!",
          rankings: room.players
        });
        return;
      }

      // Move to next question
      room.currentIndex = nextIndex;
      room.answersOpen = true;

      const nextQ = room.questions[nextIndex];

      io.to(roomId).emit("newQuestion", {
        index: nextIndex + 1,
        total: room.questions.length,
        ...nextQ
      });

      console.log(`➡ Automatically moved to Question ${nextIndex + 1}`);
    }

  }, 1000);
});



  // --------------------------------------
  // PLAYER ANSWERS QUESTION
  // --------------------------------------
 socket.on("submitAnswer", ({ roomId, playerName, answer }) => {
  const room = activeRooms[roomId];
  if (!room) return;

  const player = room.players[socket.id];
  if (!player) return;

  // Check if answers are open (timer running)
  if (!room.answersOpen) {
    console.log(`⛔ ${playerName} tried answering after time ended`);
    return;
  }

  const currentQ = room.questions[room.currentIndex];
  const correctAnswer = currentQ.answer; // ⭐ REAL VALIDATION

  const isCorrect = answer === correctAnswer;

  if (isCorrect) {
    player.score += 10;
    player.streak += 1;

    if (player.streak >= 3) {
      player.score += 5; // bonus
    }
  } else {
    player.streak = 0;
  }

  // Close answer submissions IF all players answered
  // (optional improvement later)

  // Notify host about the answer
  io.to(roomId).emit("playerAnswered", {
    playerName,
    answer,
    isCorrect
  });

  // Update leaderboard
  io.to(roomId).emit("leaderboardUpdated", {
    players: room.players
  });

});

   

  // --------------------------------------
  // MOVE TO NEXT QUESTION
  // --------------------------------------
  socket.on("nextQuestion", ({ roomId }) => {
    const room = activeRooms[roomId];
    if (!room) return;

    room.currentIndex++;

    if (room.currentIndex >= room.questions.length) {
      console.log(`🏁 Quiz finished in ${roomId}`);
      io.to(roomId).emit("quizEnded", {
        message: "Quiz Completed!",
        players: room.players,
      });
      return;
    }

    const nextQ = room.questions[room.currentIndex];
    room.answersOpen = true;

    io.to(roomId).emit("newQuestion", {
      index: room.currentIndex + 1,
      total: room.questions.length,
      ...nextQ,
    });
  });

  // --------------------------------------
  // PLAYER DISCONNECTS
  // --------------------------------------
  socket.on("disconnect", () => {
    console.log(`🔴 Socket disconnected: ${socket.id}`);

    for (const roomId in activeRooms) {
      const room = activeRooms[roomId];
      if (room.players[socket.id]) {
        delete room.players[socket.id];

        io.to(roomId).emit("playerLeft", {
          playerId: socket.id,
        });
      }
    }
  });
});

// Start DB + Server
connectDB();

server.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});



