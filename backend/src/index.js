require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const { APP_MESSAGES, HTTP_STATUS } = require('./constants');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// --- Core Middlewares ---
// Security and Optimization
app.use(helmet());
app.use(compression());

// Setup CORS
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Parse incoming JSON payloads
app.use(express.json());

// Basic Rate Limiter for general APIs
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Strict Rate Limiter for Auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts, please try again later.'
});
app.use('/api/auth', authLimiter);

// Custom request logging middleware
app.use(logger);

// --- Routes ---
// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(HTTP_STATUS.OK).json({ success: true, message: APP_MESSAGES.HEALTH_OK });
});

// Authentication Route
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users/profile', require('./routes/profile.routes'));

// Learning Modules
app.use('/api/topics', require('./routes/topics.routes'));
app.use('/api/lessons', require('./routes/lessons.routes'));
app.use('/api/problems', require('./routes/problems.routes'));
app.use('/api/quizzes', require('./routes/quizs.routes'));

// Gamification Modules
app.use('/api/quests', require('./routes/quests.routes'));
app.use('/api/badges', require('./routes/badges.routes'));
app.use('/api/progress', require('./routes/progresss.routes'));
app.use('/api/dashboard', require('./routes/dashboards.routes'));

// Advanced Features
app.use('/api/revisions', require('./routes/revisions.routes'));
app.use('/api/bookmarks', require('./routes/bookmarks.routes'));
app.use('/api/attempts', require('./routes/attempts.routes'));

// Previously implemented routes (commented for this foundation step)
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/topics', require('./routes/topics'));
// app.use('/api/problems', require('./routes/problems'));
// app.use('/api/users', require('./routes/users'));

// --- Global Error Handler ---
// Must be the last middleware in the chain
app.use(errorHandler);

// --- Server Startup ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`${APP_MESSAGES.SERVER_START} ${PORT}`);
});
