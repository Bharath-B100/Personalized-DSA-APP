const Problem = require('../models/learning/Problem');

exports.getProblemsByTopic = async (topicId) => {
  return await Problem.find({ topicId });
};

exports.getProblemById = async (id) => {
  return await Problem.findById(id);
};

const executionService = require('./executionService');

exports.evaluateSubmission = async (problemId, userId, code) => {
  const problem = await Problem.findById(problemId);
  if (!problem) throw new Error('Problem not found');

  let passed = 0;
  let firstFailedTestCase = null;
  let firstFailedOutput = null;
  let firstFailedError = null;

  for (let i = 0; i < problem.testCases.length; i++) {
    const tc = problem.testCases[i];
    const result = await executionService.executeJavaCode(code, tc.input);

    if (!result.success) {
      firstFailedTestCase = tc;
      firstFailedOutput = result.output;
      firstFailedError = result.error;
      break;
    }

    const actualOutput = result.output ? result.output.trim() : '';
    const expectedOutput = tc.expectedOutput.trim();

    if (actualOutput === expectedOutput) {
      passed++;
    } else {
      firstFailedTestCase = tc;
      firstFailedOutput = actualOutput;
      break;
    }
  }

  const isAccepted = passed === problem.testCases.length;
  
  return {
    isAccepted,
    executionTimeMs: 42, // Piston API doesn't guarantee strict time metrics, mock for now
    testCasesPassed: passed,
    totalTestCases: problem.testCases.length,
    xpReward: problem.xpReward,
    error: firstFailedError,
    failedTestCase: isAccepted ? null : {
      input: firstFailedTestCase.input,
      expectedOutput: firstFailedTestCase.expectedOutput,
      actualOutput: firstFailedOutput
    }
  };
};
