const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true, index: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOptionIndex: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Quiz', QuizSchema);
