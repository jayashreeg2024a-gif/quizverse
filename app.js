// src/app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const quizRoutes = require('./routes/quiz.routes');
const fileUpload = require('express-fileupload');

const app = express();

// Middlewares
app.use(cors());
app.use(fileUpload());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname + '/frontend'));
app.use("/api/room", require("./routes/room.routes"));


// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: Date.now() });
});

// Temporary test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend ready' });
});

module.exports = app;

