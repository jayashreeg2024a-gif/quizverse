// src/routes/quiz.routes.js
const express = require('express');
const router = express.Router();

const { authMiddleware } = require('../middleware/auth');

const {
  createQuiz,
  getQuiz,
  generateQuizFromText,
  generateQuizFromTopic,
  uploadPDFQuiz,
  speechToQuiz
} = require('../controllers/quiz.controller');

const { generateRoomId } = require("../utils/room");



// ---------------------- REAL-TIME QUIZ: ROOM MANAGEMENT ----------------------

// Host creates a quiz room
router.post("/create-room", authMiddleware, (req, res) => {
  const roomId = generateRoomId();
  return res.json({ roomId });
});

// Player validates or joins a room (REST check – socket joining happens on frontend)
router.post("/join-room", authMiddleware, (req, res) => {
  const { roomId } = req.body;

  if (!roomId) {
    return res.status(400).json({ error: "Room ID is required" });
  }

  return res.json({ message: "Room validated", roomId });
});



// ---------------------- CORE QUIZ ROUTES ----------------------

// Create quiz manually (not AI)
router.post('/create', authMiddleware, createQuiz);

// Get quiz by ID
router.get('/:quizId', authMiddleware, getQuiz);



// ---------------------- AI QUIZ GENERATION ROUTES ----------------------

// 1) Generate quiz from pasted text input
router.post('/generate/text', authMiddleware, generateQuizFromText);

// 2) Generate quiz from topic
router.post('/generate/topic', authMiddleware, generateQuizFromTopic);

// 3) Generate quiz from uploaded PDF
router.post('/generate/pdf', authMiddleware, uploadPDFQuiz);

// 4) Generate quiz from speech (audio)
router.post('/generate/speech', authMiddleware, speechToQuiz);



module.exports = router;

