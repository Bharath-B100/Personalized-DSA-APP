const axios = require('axios');

const PISTON_API_URL = 'https://emkc.org/api/v2/piston/execute';

exports.executeJavaCode = async (sourceCode, input) => {
  try {
    const response = await axios.post(PISTON_API_URL, {
      language: 'java',
      version: '*',
      files: [
        { name: 'Main.java', content: sourceCode }
      ],
      stdin: input || '',
      compile_timeout: 10000,
      run_timeout: 5000,
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 20000,
    });

    const compile = response.data.compile || {};
    const run     = response.data.run     || {};

    if (compile.code !== undefined && compile.code !== 0) {
      return { success: false, output: compile.output, error: compile.output };
    }

    return {
      success: run.code === 0,
      output: run.stdout || run.output || '',
      error:  run.code !== 0 ? (run.stderr || run.output || 'Runtime Error') : null,
    };
  } catch (error) {
    console.error('Execution API error:', error.message);
    throw new Error('Code execution service is currently unavailable.');
  }
};
