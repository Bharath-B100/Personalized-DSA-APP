const { HTTP_STATUS } = require('../constants');
const progressService = require('../services/progressService');
const gamificationService = require('../services/gamificationService');

exports.getProgress = async (req, res, next) => {
  try {
    const progress = await progressService.getProgress(req.user.id);
    res.status(HTTP_STATUS.OK).json({ success: true, data: progress });
  } catch (err) { next(err); }
};

exports.markTopicComplete = async (req, res, next) => {
  try {
    const progress = await progressService.markTopicComplete(req.user.id, req.params.topicId);
    // Award XP for completing a topic
    const gamification = await gamificationService.awardXP(req.user.id, 'LESSON', {});
    res.status(HTTP_STATUS.OK).json({ success: true, data: progress, gamification });
  } catch (err) { next(err); }
};

exports.getNextTopic = async (req, res, next) => {
  try {
    const topic = await progressService.getNextTopic(req.user.id);
    res.status(HTTP_STATUS.OK).json({ success: true, data: topic });
  } catch (err) { next(err); }
};