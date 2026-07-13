const mongoose = require('mongoose');

const QuestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['Daily', 'Weekly'], required: true },
  category: { type: String, enum: ['Warmup', 'Grind', 'Memory_Lane', 'Consistency', 'Topic_Master'] },
  targetAmount: { type: Number, required: true },
  currentAmount: { type: Number, default: 0 },
  xpReward: { type: Number, required: true },
  badgeReward: { type: mongoose.Schema.Types.ObjectId, ref: 'Badge' }, // Optional
  isCompleted: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true, index: true }
}, { timestamps: true });

module.exports = mongoose.model('UserQuest', QuestSchema);
