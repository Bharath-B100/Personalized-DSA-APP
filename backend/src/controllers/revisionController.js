const { HTTP_STATUS } = require('../constants');
const revisionService = require('../services/revisionService');

exports.getRevisions = async (req, res, next) => {
  try {
    // const data = await revisionService.getRevisions();
    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};