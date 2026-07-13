const Badge = require('../models/gamification/Badge');

exports.getBadges = async (req, res, next) => {
  try {
    // In a full implementation, you'd have a UserBadge mapping table, but here we just return available badges
    const badges = await Badge.find();
    res.json({ success: true, badges });
  } catch (error) {
    next(error);
  }
};