const { HTTP_STATUS } = require('../constants');

// @desc    Get sample data
// @route   GET /api/sample
// @access  Public
exports.getSampleData = (req, res, next) => {
  try {
    // Simulating fetching data
    const data = {
      id: 1,
      message: 'This is sample data to demonstrate the controller pattern.',
      gamificationEnabled: true
    };
    
    res.status(HTTP_STATUS.OK).json({
      success: true,
      data
    });
  } catch (error) {
    // Pass errors to the global error handler
    next(error);
  }
};

// @desc    Create sample data (simulates a bad request)
// @route   POST /api/sample
// @access  Public
exports.createSampleData = (req, res, next) => {
  try {
    const { name } = req.body;
    
    if (!name) {
      res.status(HTTP_STATUS.BAD_REQUEST);
      throw new Error('Please add a name field');
    }
    
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      data: { id: 2, name }
    });
  } catch (error) {
    next(error);
  }
};
