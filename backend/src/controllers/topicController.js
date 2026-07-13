const { HTTP_STATUS } = require('../constants');
const topicService = require('../services/topicService');

exports.getAllTopics = async (req, res, next) => {
  try {
    const topics = await topicService.getAllTopics();
    res.status(HTTP_STATUS.OK).json({ success: true, data: topics });
  } catch (error) {
    next(error);
  }
};

exports.getTopicById = async (req, res, next) => {
  try {
    const topic = await topicService.getTopicById(req.params.id);
    if (!topic) {
      res.status(HTTP_STATUS.NOT_FOUND);
      throw new Error('Topic not found');
    }
    res.status(HTTP_STATUS.OK).json({ success: true, data: topic });
  } catch (error) {
    next(error);
  }
};
