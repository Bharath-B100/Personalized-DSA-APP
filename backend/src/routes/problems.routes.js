const express = require('express');
const router = express.Router();
const problemController = require('../controllers/problemController');
const auth = require('../middlewares/auth');
const { body } = require('express-validator');
const validateRequest = require('../middlewares/validateRequest');

router.get('/topic/:topicId', auth, problemController.getProblemsByTopic);
router.get('/:id', auth, problemController.getProblemById);

router.post('/:id/submit', 
  auth, 
  [
    body('code').notEmpty().withMessage('Code is required')
  ],
  validateRequest,
  problemController.submitProblem
);

module.exports = router;
