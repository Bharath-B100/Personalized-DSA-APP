const { HTTP_STATUS } = require('../constants');
const quizService = require('../services/quizService');

exports.getQuizs = async (req, res, next) => {
  try {
    // const data = await quizService.getQuizs();
    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};