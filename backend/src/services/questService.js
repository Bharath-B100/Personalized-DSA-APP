const Quest = require('../models/gamification/Quest');

// Template pool for daily quest generation
const QUEST_TEMPLATES = [
  { title: 'Solve 1 Easy Problem', description: 'Warm up with an easy problem today.', category: 'Warmup', targetAmount: 1, xpReward: 20 },
  { title: 'Solve 2 Problems', description: 'Solve any 2 problems to keep the grind going.', category: 'Grind', targetAmount: 2, xpReward: 35 },
  { title: 'Solve 1 Medium Problem', description: 'Push yourself with a medium difficulty problem.', category: 'Grind', targetAmount: 1, xpReward: 30 },
  { title: 'Complete a Topic', description: 'Finish all problems in any topic.', category: 'Topic_Master', targetAmount: 1, xpReward: 50 },
  { title: 'Log in 3 Days in a Row', description: 'Consistency is key. Maintain your streak!', category: 'Consistency', targetAmount: 3, xpReward: 25 },
  { title: 'Solve 3 Easy Problems', description: 'Build momentum with quick wins.', category: 'Warmup', targetAmount: 3, xpReward: 30 },
];

/**
 * Gets today's quests for the user, or generates new ones if none exist yet today.
 */
exports.getOrGenerateDailyQuests = async (userId) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  // Check if quests already generated today
  const existing = await Quest.find({
    userId,
    createdAt: { $gte: startOfDay, $lte: endOfDay },
    type: 'Daily'
  });

  if (existing.length > 0) return existing;

  // Generate 3 random quests for today
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const shuffled = [...QUEST_TEMPLATES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);

  const newQuests = selected.map(t => ({
    userId,
    title: t.title,
    description: t.description,
    type: 'Daily',
    category: t.category,
    targetAmount: t.targetAmount,
    currentAmount: 0,
    xpReward: t.xpReward,
    isCompleted: false,
    expiresAt: tomorrow,
  }));

  return await Quest.insertMany(newQuests);
};

/**
 * Increment quest progress for a user by category (e.g., 'Warmup' after solving an easy problem).
 */
exports.incrementQuestProgress = async (userId, category) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const activeQuests = await Quest.find({
    userId,
    category,
    isCompleted: false,
    type: 'Daily',
    createdAt: { $gte: startOfDay }
  });

  for (const quest of activeQuests) {
    quest.currentAmount = Math.min(quest.currentAmount + 1, quest.targetAmount);
    if (quest.currentAmount >= quest.targetAmount) {
      quest.isCompleted = true;
    }
    await quest.save();
  }

  return activeQuests;
};