const { validationResult } = require('express-validator');
const { HTTP_STATUS } = require('../constants');

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

module.exports = validateRequest;
