const express = require('express');
const router  = express.Router();
const bookmarkController = require('../controllers/bookmarkController');
const auth = require('../middlewares/auth');

router.get('/',                     auth, bookmarkController.getBookmarks);
router.post('/:problemId',          auth, bookmarkController.addBookmark);
router.delete('/:problemId',        auth, bookmarkController.removeBookmark);

module.exports = router;