// src/controllers/quiz.controller.js

const Quiz = require("../models/quiz.model");
const User = require("../models/user.model");
const { generateQuiz } = require("../services/ai.service");
const pdfParse = require("pdf-parse");

// ---------------------- CREATE QUIZ (Manual) ----------------------
exports.createQuiz = async (req, res) => {
  try {
    const { title, questions } = req.body;

    if (!title || !questions) {
      return res.status(400).json({ error: "Title and questions are required" });
    }

    const quiz = await Quiz.create({
      title,
      createdBy: req.user._id,
      questions,
    });

    return res.json({ message: "Quiz created successfully", quiz });
  } catch (err) {
    console.error("Create Quiz Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

// ---------------------- GET QUIZ BY ID ----------------------
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);

    if (!quiz) return res.status(404).json({ error: "Quiz not found" });

    return res.json(quiz);
  } catch (err) {
    console.error("Get Quiz Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

// ---------------------- AI GENERATION: TOPIC ----------------------
exports.generateQuizFromTopic = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) return res.status(400).json({ error: "Topic is required" });

    const quizData = await generateQuiz(topic);

    return res.json({
      message: "Quiz generated successfully from topic",
      quiz: quizData,
    });

  } catch (err) {
    console.error("Topic AI Error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// ---------------------- AI GENERATION: TEXT ----------------------
exports.generateQuizFromText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) return res.status(400).json({ error: "Text is required" });

    const quizData = await generateQuiz(text);

    return res.json({
      message: "Quiz generated successfully from text",
      quiz: quizData,
    });

  } catch (err) {
    console.error("Text AI Error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// ---------------------- AI GENERATION: PDF ----------------------
exports.uploadPDFQuiz = async (req, res) => {
  try {
    if (!req.files || !req.files.pdf) {
      return res.status(400).json({ error: "PDF file is required" });
    }

    const pdfBuffer = req.files.pdf.data;

    // Require here (pdf-parse works best when loaded inside function)
    const pdfParse = require("pdf-parse");

    const result = await pdfParse(pdfBuffer);
    const extractedText = result.text;

    const quizData = await generateQuiz(extractedText);

    return res.json({
      message: "Quiz generated successfully from PDF",
      quiz: quizData,
      extractedCharacters: extractedText.length,
    });

  } catch (err) {
    console.error("🔥 PDF AI Error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};


// ---------------------- SPEECH (Later) ----------------------
exports.speechToQuiz = async (req, res) => {
  try {
    if (!req.files || !req.files.audio) {
      return res.status(400).json({ error: "Audio file is required" });
    }

    return res.json({
      message: "Audio received successfully",
      audioSize: req.files.audio.data.length,
    });

  } catch (err) {
    console.error("Speech AI Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};




