const fs = require('fs');
const path = require('path');

const modules = [
  'lesson', 'quiz', 'progress', 'quest', 'badge', 'revision', 'bookmark', 'attempt', 'dashboard'
];

const generateFiles = () => {
  modules.forEach(mod => {
    const Mod = mod.charAt(0).toUpperCase() + mod.slice(1);
    const routesPath = path.join(__dirname, 'src/routes', `${mod}s.routes.js`);
    const controllerPath = path.join(__dirname, 'src/controllers', `${mod}Controller.js`);
    const servicePath = path.join(__dirname, 'src/services', `${mod}Service.js`);

    // Routes
    if (!fs.existsSync(routesPath)) {
      fs.writeFileSync(routesPath, `const express = require('express');\nconst router = express.Router();\nconst ${mod}Controller = require('../controllers/${mod}Controller');\nconst auth = require('../middlewares/auth');\n\nrouter.get('/', auth, ${mod}Controller.get${Mod}s);\n\nmodule.exports = router;`);
    }

    // Controller
    if (!fs.existsSync(controllerPath)) {
      fs.writeFileSync(controllerPath, `const { HTTP_STATUS } = require('../constants');\nconst ${mod}Service = require('../services/${mod}Service');\n\nexports.get${Mod}s = async (req, res, next) => {\n  try {\n    // const data = await ${mod}Service.get${Mod}s();\n    res.status(HTTP_STATUS.OK).json({ success: true, data: [] });\n  } catch (error) {\n    next(error);\n  }\n};`);
    }

    // Service
    if (!fs.existsSync(servicePath)) {
      fs.writeFileSync(servicePath, `// const ${Mod} = require('../models/.../${Mod}');\n\nexports.get${Mod}s = async () => {\n  return [];\n};`);
    }
  });
  console.log('Scaffolding complete!');
};

generateFiles();
