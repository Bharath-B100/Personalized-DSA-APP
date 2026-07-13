const { HTTP_STATUS } = require('../constants');
const bookmarkService = require('../services/bookmarkService');

exports.getBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await bookmarkService.getBookmarks(req.user.id);
    res.status(HTTP_STATUS.OK).json({ success: true, data: bookmarks });
  } catch (err) { next(err); }
};

exports.addBookmark = async (req, res, next) => {
  try {
    const bm = await bookmarkService.addBookmark(req.user.id, req.params.problemId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: bm });
  } catch (err) { next(err); }
};

exports.removeBookmark = async (req, res, next) => {
  try {
    await bookmarkService.removeBookmark(req.user.id, req.params.problemId);
    res.status(HTTP_STATUS.OK).json({ success: true, message: 'Bookmark removed' });
  } catch (err) { next(err); }
};