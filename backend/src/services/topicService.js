const Topic = require('../models/learning/Topic');

exports.getAllTopics = async () => {
  return await Topic.find().sort({ order: 1 }).populate('prerequisites', 'title order');
};

exports.getTopicById = async (id) => {
  return await Topic.findById(id).populate('prerequisites', 'title order');
};
