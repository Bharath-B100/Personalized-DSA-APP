const Quest = require('../models/gamification/Quest');
const questService = require('../services/questService');
const { awardXP } = require('../services/gamificationService');

exports.getQuests = async (req, res, next) => {
  try {
    const quests = await questService.getOrGenerateDailyQuests(req.user.id);
    res.json({ success: true, quests });
  } catch (error) {
    next(error);
  }
};

exports.completeQuest = async (req, res, next) => {
  try {
    const { questId } = req.params;
    const quest = await Quest.findOne({ _id: questId, userId: req.user.id });
    
    if (!quest) return res.status(404).json({ success: false, msg: 'Quest not found' });
    if (quest.isCompleted) return res.status(400).json({ success: false, msg: 'Quest already completed' });

    quest.currentAmount += 1; // Assuming completing one part of it
    
    if (quest.currentAmount >= quest.targetAmount) {
      quest.isCompleted = true;
      // Award XP using gamification service (can mock type as SOLVE_PROBLEM or custom)
      const user = await require('../models/User').findById(req.user.id);
      user.xp += quest.xpReward;
      await user.save();
      // Need a more robust call to gamificationService.awardXP, but this is a simplified version
    }

    await quest.save();
    res.json({ success: true, quest });
  } catch (error) {
    next(error);
  }
};