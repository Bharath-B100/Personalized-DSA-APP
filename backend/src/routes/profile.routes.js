const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const auth = require('../middlewares/auth');

router.post('/setup', auth, profileController.setupProfile);

module.exports = router;
