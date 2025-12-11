// src/config/db.js
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quizverse';

// In-Memory Storage
global.mockDB = {
  users: [
    {
      _id: "seed_user_1",
      name: "QuizMaster",
      email: "admin@quizverse.com",
      password: "$2b$10$k7BPcJrJ4z..m.3jNeyHbORoZjY/qV.dmO2bL77/uYay.9edFpWzC",
      role: "admin",
      xp: 100,
      streak: 5
    }
  ],
  quizzes: []
};

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.warn('⚠️ MongoDB connection failed. Switching to IN-MEMORY mode (Data will be lost on restart).');
    global.useMockDB = true;
  }
}

module.exports = { connectDB };
