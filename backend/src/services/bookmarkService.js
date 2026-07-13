const Bookmark = require('../models/tracking/Bookmark');
const Problem  = require('../models/learning/Problem');

exports.getBookmarks = async (userId) => {
  return await Bookmark.find({ userId }).populate('problemId');
};

exports.addBookmark = async (userId, problemId) => {
  // upsert to avoid duplicates
  return await Bookmark.findOneAndUpdate(
    { userId, problemId },
    { userId, problemId },
    { upsert: true, new: true }
  );
};

exports.removeBookmark = async (userId, problemId) => {
  return await Bookmark.findOneAndDelete({ userId, problemId });
};

exports.isBookmarked = async (userId, problemId) => {
  const bm = await Bookmark.findOne({ userId, problemId });
  return !!bm;
};