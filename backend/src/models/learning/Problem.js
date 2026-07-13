const mongoose = require('mongoose');

const ProblemSchema = new mongoose.Schema({
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true, index: true },
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true, index: true },
  description: { type: String, required: true },
  starterCode: { type: String, required: true },
  optimalSolution: { type: String },
  testCases: [{
    input: { type: String, required: true },
    expectedOutput: { type: String, required: true },
    isHidden: { type: Boolean, default: false }
  }],
  xpReward: { type: Number, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Problem', ProblemSchema);
