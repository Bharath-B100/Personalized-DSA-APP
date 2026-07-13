const express = require('express');
const router  = express.Router();
const progressController = require('../controllers/progressController');
const auth = require('../middlewares/auth');

router.get('/',                          auth, progressController.getProgress);
router.get('/next-topic',                auth, progressController.getNextTopic);
router.post('/topic/:topicId/complete',  auth, progressController.markTopicComplete);

module.exports = router;