const express = require('express');
const router = express.Router();
const badgeController = require('../controllers/badgeController');
const auth = require('../middlewares/auth');

router.get('/', auth, badgeController.getBadges);

module.exports = router;