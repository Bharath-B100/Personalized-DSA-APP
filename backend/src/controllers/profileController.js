const Profile = require('../models/Profile');
const { HTTP_STATUS } = require('../constants');

exports.setupProfile = async (req, res, next) => {
  try {
    const { skillLevel, targetPlacementDate, dailyStudyMinutes, weakTopics, javaFocusLevel } = req.body;
    
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ success: false, msg: 'Profile not found' });
    }

    profile.skillLevel = skillLevel || profile.skillLevel;
    profile.targetPlacementDate = targetPlacementDate || profile.targetPlacementDate;
    profile.dailyStudyMinutes = dailyStudyMinutes || profile.dailyStudyMinutes;
    profile.weakTopics = weakTopics || profile.weakTopics;
    profile.javaFocusLevel = javaFocusLevel || profile.javaFocusLevel;
    profile.isSetupComplete = true;

    await profile.save();

    // In the future, this is where we call personalizerService.generateCustomRoadmap(req.user.id)
    
    res.status(HTTP_STATUS.OK).json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};
