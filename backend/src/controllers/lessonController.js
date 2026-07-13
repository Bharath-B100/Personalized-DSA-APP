const { HTTP_STATUS } = require('../constants');
const lessonService = require('../services/lessonService');

exports.getLessons = async (req, res, next) => {
  try {
    // const data = await lessonService.getLessons();
    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};