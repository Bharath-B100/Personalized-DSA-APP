const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, index: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  iceBlocks: { type: Number, default: 0, max: 2 },
  streak: {
    current: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    lastActiveDate: { type: Date },
    lastIceBlockUseDate: { type: Date },
    iceBlockProgress: { type: Number, default: 0 } // Tracks days towards next ice block (0-7)
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
