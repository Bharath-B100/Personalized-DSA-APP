const express = require('express');
const router = express.Router();
const topicController = require('../controllers/topicController');
const auth = require('../middlewares/auth');

router.get('/', auth, topicController.getAllTopics);
router.get('/:id', auth, topicController.getTopicById);

module.exports = router;
