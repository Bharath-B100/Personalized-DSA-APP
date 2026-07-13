const logger = (req, res, next) => {
  const currentDateTime = new Date().toISOString();
  console.log(`[${currentDateTime}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
