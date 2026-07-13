const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  isSetupComplete: { type: Boolean, default: false },
  skillLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  targetPlacementDate: { type: Date },
  dailyStudyMinutes: { type: Number, default: 30 },
  weakTopics: [{ type: String }],
  favoriteTopics: [{ type: String }],
  learningSpeed: { type: String, enum: ['Standard', 'Fast-Track'], default: 'Standard' },
  reminderPreferences: {
    email: { type: Boolean, default: false },
    push: { type: Boolean, default: false }
  },
  javaFocusLevel: { type: String, enum: ['Syntax', 'DSA_Only', 'Interview_Prep'], default: 'Interview_Prep' }
}, { timestamps: true });

module.exports = mongoose.model('Profile', ProfileSchema);
