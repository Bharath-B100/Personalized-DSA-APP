const fs = require('fs');
const path = require('path');

const dirs = [
  'src',
  'src/assets',
  'src/components/ui',
  'src/components/layouts',
  'src/features/auth',
  'src/features/learning',
  'src/features/gamification',
  'src/pages',
  'src/store',
  'src/services',
  'src/utils',
  'src/styles'
];

dirs.forEach(d => fs.mkdirSync(path.join(__dirname, d), { recursive: true }));

const packageJson = {
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tanstack/react-query": "^5.0.0",
    "axios": "^1.6.0",
    "lucide-react": "^0.300.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "zustand": "^4.4.7"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.0"
  }
};
fs.writeFileSync(path.join(__dirname, 'package.json'), JSON.stringify(packageJson, null, 2));

const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
`;
fs.writeFileSync(path.join(__dirname, 'vite.config.js'), viteConfig);

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gamified DSA</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), indexHtml);

const mainJsx = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`;
fs.writeFileSync(path.join(__dirname, 'src/main.jsx'), mainJsx);

const appJsx = `import React from 'react'

function App() {
  return (
    <div>
      <h1>Gamified DSA Setup Complete!</h1>
    </div>
  )
}

export default App
`;
fs.writeFileSync(path.join(__dirname, 'src/App.jsx'), appJsx);

const indexCss = `:root {
  --bg-color: #0f172a;
  --text-color: #f8fafc;
}
body {
  margin: 0;
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: 'Inter', sans-serif;
}
`;
fs.writeFileSync(path.join(__dirname, 'src/styles/index.css'), indexCss);

console.log('Frontend scaffolding completed.');
