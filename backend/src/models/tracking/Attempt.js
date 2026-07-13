const mongoose = require('mongoose');

const AttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true, index: true },
  codeSubmitted: { type: String, required: true },
  isSuccessful: { type: Boolean, required: true },
  executionTimeMs: { type: Number },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Attempt', AttemptSchema);
