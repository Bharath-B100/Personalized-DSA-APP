const mongoose = require('mongoose');

const RevisionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },
  easeFactor: { type: Number, default: 2.5 },
  intervalDays: { type: Number, default: 1 },
  nextReviewDate: { type: Date, required: true, index: true }
}, { timestamps: true });

module.exports = mongoose.model('Revision', RevisionSchema);
