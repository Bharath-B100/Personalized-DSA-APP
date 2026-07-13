const express = require('express');
const router = express.Router();
const attemptController = require('../controllers/attemptController');
const auth = require('../middlewares/auth');

router.get('/', auth, attemptController.getAttempts);

module.exports = router;