const { HTTP_STATUS } = require('../constants');
const dashboardService = require('../services/dashboardService');

exports.getDashboards = async (req, res, next) => {
  try {
    // const data = await dashboardService.getDashboards();
    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};