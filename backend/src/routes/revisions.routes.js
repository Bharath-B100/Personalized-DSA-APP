const express = require('express');
const router = express.Router();
const revisionController = require('../controllers/revisionController');
const auth = require('../middlewares/auth');

router.get('/', auth, revisionController.getRevisions);

module.exports = router;