const express = require('express');
const router = express.Router();
const { getSampleData, createSampleData } = require('../controllers/sampleController');

router.route('/')
  .get(getSampleData)
  .post(createSampleData);

module.exports = router;
