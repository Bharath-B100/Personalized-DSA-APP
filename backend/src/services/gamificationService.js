const User = require('../models/User');

const calculateXP = (type, difficulty, isFirstTry, accuracy) => {
  let xp = 0;
  if (type === 'SOLVE_PROBLEM') {
    if (difficulty === 'Easy') xp = 10;
    else if (difficulty === 'Medium') xp = 25;
    else if (difficulty === 'Hard') xp = 50;

    if (isFirstTry) xp = Math.floor(xp * 1.2);
  } else if (type === 'LESSON') {
    xp = 5;
  } else if (type === 'QUIZ') {
    xp = 15 + Math.floor(accuracy / 10);
  } else if (type === 'REVISION') {
    xp = 15;
  }
  return xp;
};

const getLevelFromXP = (xp) => {
  // Level N requires = 100 * (N ^ 1.5)
  // Therefore, N = (XP / 100) ^ (1/1.5)
  if (xp < 100) return 1;
  const level = Math.floor(Math.pow(xp / 100, 1 / 1.5));
  return level > 0 ? level : 1;
};

const updateStreak = async (user) => {
  const now = new Date();
  const lastActive = user.streak.lastActiveDate;
  
  if (!lastActive) {
    user.streak.current = 1;
    user.streak.max = 1;
  } else {
    // Determine days difference
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfLastActive = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());
    const diffTime = Math.abs(startOfToday - startOfLastActive);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    if (diffDays === 1) {
      // Consecutive day
      user.streak.current += 1;
      user.streak.iceBlockProgress += 1;
      
      // Earn ice block every 7 days
      if (user.streak.iceBlockProgress >= 7 && user.iceBlocks < 2) {
        user.iceBlocks += 1;
        user.streak.iceBlockProgress = 0;
      }
    } else if (diffDays > 1) {
      // Missed days
      let daysMissed = diffDays - 1;
      if (user.iceBlocks >= daysMissed) {
        // Used iceblocks to save streak
        user.iceBlocks -= daysMissed;
        user.streak.lastIceBlockUseDate = now;
        user.streak.current += 1; // Count today
      } else {
        // Streak broken
        user.streak.current = 1;
        user.streak.iceBlockProgress = 0;
      }
    }
    // If diffDays === 0, same day, do nothing to streak count
  }
  
  if (user.streak.current > user.streak.max) {
    user.streak.max = user.streak.current;
  }
  
  user.streak.lastActiveDate = now;
  return user;
};

exports.awardXP = async (userId, type, details) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  const earnedXP = calculateXP(type, details.difficulty, details.isFirstTry, details.accuracy);
  user.xp += earnedXP;
  
  // Update level
  const newLevel = getLevelFromXP(user.xp);
  if (newLevel > user.level) {
    user.level = newLevel;
    // Potentially trigger level up event/notification
  }

  // Update streak if they earned enough XP today (e.g. at least 10 XP total)
  // For simplicity, any meaningful action updates the streak
  await updateStreak(user);

  await user.save();
  return { earnedXP, totalXP: user.xp, level: user.level, streak: user.streak.current };
};
