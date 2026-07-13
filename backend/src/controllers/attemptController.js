const { HTTP_STATUS } = require('../constants');
const attemptService = require('../services/attemptService');

exports.getAttempts = async (req, res, next) => {
  try {
    // const data = await attemptService.getAttempts();
    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};