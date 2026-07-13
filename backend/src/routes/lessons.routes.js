const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lessonController');
const auth = require('../middlewares/auth');

router.get('/', auth, lessonController.getLessons);

module.exports = router;