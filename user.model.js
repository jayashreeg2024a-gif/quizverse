const mongoose = require('mongoose');

// Real Schema
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'host', 'participant'], default: 'participant' },
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const RealUser = mongoose.model('User', UserSchema);

// Mock Wrapper
class MockUser {
  static async findOne(query) {
    if (global.useMockDB) {
      if (query.email) return global.mockDB.users.find(u => u.email === query.email);
      return null;
    }
    return RealUser.findOne(query);
  }

  static async findById(id) {
    if (global.useMockDB) {
      return global.mockDB.users.find(u => u._id === id);
    }
    return RealUser.findById(id);
  }

  static async create(data) {
    if (global.useMockDB) {
      const newUser = { ...data, _id: Date.now().toString(), createdAt: new Date(), updatedAt: new Date() };
      global.mockDB.users.push(newUser);
      return newUser;
    }
    return RealUser.create(data);
  }
}

module.exports = MockUser;
