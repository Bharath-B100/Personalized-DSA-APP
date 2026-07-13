const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Consistency', 'Topic', 'Quality', 'Placement'], required: true },
  imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Badge', BadgeSchema);
