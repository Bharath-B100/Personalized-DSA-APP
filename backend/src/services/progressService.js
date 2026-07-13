const UserProgress = require('../models/tracking/UserProgress');
const Topic        = require('../models/learning/Topic');

exports.getProgress = async (userId) => {
  let progress = await UserProgress.findOne({ userId });
  if (!progress) {
    progress = await UserProgress.create({ userId, completedTopics: [], completedProblems: [] });
  }
  return progress;
};

exports.markProblemComplete = async (userId, problemId) => {
  const progress = await exports.getProgress(userId);
  const alreadyDone = progress.completedProblems.some(id => id.toString() === problemId.toString());
  if (!alreadyDone) {
    progress.completedProblems.push(problemId);
    await progress.save();
  }
  return progress;
};

exports.markTopicComplete = async (userId, topicId) => {
  const progress = await exports.getProgress(userId);
  const alreadyDone = progress.completedTopics.some(id => id.toString() === topicId.toString());
  if (!alreadyDone) {
    progress.completedTopics.push(topicId);
  }
  await progress.save();
  return progress;
};

/**
 * Returns the next recommended topic ID that the user hasn't completed yet.
 */
exports.getNextTopic = async (userId) => {
  const progress = await exports.getProgress(userId);
  const completedIds = progress.completedTopics.map(id => id.toString());
  const nextTopic = await Topic.findOne({ _id: { $nin: completedIds } }).sort({ order: 1 });
  return nextTopic;
};