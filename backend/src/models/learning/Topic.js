const mongoose = require('mongoose');

const TopicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  order: { type: Number, required: true, index: true },
  phase: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  placementCriticality: { type: String, enum: ['Low', 'Medium', 'High', 'Highest'], default: 'Medium' },
  prerequisites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Topic' }],
  isPremium: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Topic', TopicSchema);
