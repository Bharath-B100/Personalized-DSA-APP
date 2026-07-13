const { HTTP_STATUS } = require('../constants');
const problemService = require('../services/problemService');
const gamificationService = require('../services/gamificationService');
const progressService = require('../services/progressService');
const questService = require('../services/questService');
const bookmarkService = require('../services/bookmarkService');

exports.getProblemsByTopic = async (req, res, next) => {
  try {
    const problems = await problemService.getProblemsByTopic(req.params.topicId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: problems });
  } catch (error) { next(error); }
};

exports.getProblemById = async (req, res, next) => {
  try {
    const problem = await problemService.getProblemById(req.params.id);
    if (!problem) { res.status(HTTP_STATUS.NOT_FOUND); throw new Error('Problem not found'); }

    // Also send bookmark status
    const isBookmarked = await bookmarkService.isBookmarked(req.user.id, req.params.id);
    res.status(HTTP_STATUS.OK).json({ success: true, data: { ...problem.toObject(), isBookmarked } });
  } catch (error) { next(error); }
};

exports.submitProblem = async (req, res, next) => {
  try {
    const { code } = req.body;
    const result = await problemService.evaluateSubmission(req.params.id, req.user.id, code);
    
    let gamification = null;
    if (result.isAccepted) {
      // Get problem for difficulty
      const problem = await problemService.getProblemById(req.params.id);
      // Award XP
      gamification = await gamificationService.awardXP(req.user.id, 'SOLVE_PROBLEM', {
        difficulty: problem.difficulty,
        isFirstTry: true,
      });
      // Mark problem complete in progress
      await progressService.markProblemComplete(req.user.id, req.params.id);
      // Increment quest progress
      const category = problem.difficulty === 'Easy' ? 'Warmup' : 'Grind';
      await questService.incrementQuestProgress(req.user.id, category);
      await questService.incrementQuestProgress(req.user.id, 'Grind'); // Solve X problems quest
    }
    
    res.status(HTTP_STATUS.OK).json({ success: true, data: result, gamification });
  } catch (error) { next(error); }
};
