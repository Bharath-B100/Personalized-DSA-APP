const mongoose = require('mongoose');

const UserProgressSchema = new mongoose.Schema({
  userId:            { type: mongoose.Schema.Types.ObjectId, ref: 'User',    required: true, index: true },
  completedTopics:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'Topic' }],
  completedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }],
  currentTopicId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
}, { timestamps: true });

UserProgressSchema.index({ userId: 1 }, { unique: true });

module.exports = mongoose.model('UserProgress', UserProgressSchema);
