const express = require('express');
const router = express.Router();
const questController = require('../controllers/questController');
const auth = require('../middlewares/auth');

router.get('/', auth, questController.getQuests);
router.post('/:questId/complete', auth, questController.completeQuest);

module.exports = router;