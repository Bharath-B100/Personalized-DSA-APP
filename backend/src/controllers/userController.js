const User = require('../models/User');
const gamificationService = require('../services/gamificationService');

exports.getProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('completedTopics').populate('completedProblems');
    res.json({
      xp: user.xp,
      level: user.level,
      currentStreak: user.currentStreak,
      completedTopics: user.completedTopics,
      completedProblems: user.completedProblems
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
