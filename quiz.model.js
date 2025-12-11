const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  correctAnswer: { type: Number, required: true },
  explanation: { type: String },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
  bloom: { type: String, enum: ["Remember", "Understand", "Apply", "Analyze"], default: "Remember" }
});

const QuizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    questions: [QuestionSchema],
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const RealQuiz = mongoose.model("Quiz", QuizSchema);

// Mock Wrapper
class MockQuiz {
  static async create(data) {
    if (global.useMockDB) {
      const newQuiz = { ...data, _id: Date.now().toString() };
      global.mockDB.quizzes.push(newQuiz);
      return newQuiz;
    }
    return RealQuiz.create(data);
  }

  static async findById(id) {
    if (global.useMockDB) {
      return global.mockDB.quizzes.find(q => q._id === id);
    }
    return RealQuiz.findById(id);
  }
}

module.exports = MockQuiz;
