const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const auth = require('../middlewares/auth');

router.get('/', auth, quizController.getQuizs);

module.exports = router;