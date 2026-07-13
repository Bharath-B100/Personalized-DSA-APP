const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  entityId: { type: mongoose.Schema.Types.ObjectId, required: true },
  entityType: { type: String, enum: ['Lesson', 'Problem', 'Quiz'], required: true },
  status: { type: String, enum: ['Completed'], default: 'Completed' },
  completedAt: { type: Date, default: Date.now }
}, { timestamps: true });

ProgressSchema.index({ userId: 1, entityId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', ProgressSchema);
