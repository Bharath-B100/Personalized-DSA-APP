const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true, index: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  order: { type: Number, required: true },
  xpReward: { type: Number, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Lesson', LessonSchema);
