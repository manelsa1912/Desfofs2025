const express = require('express');
const helmet = require('helmet');
const app = express();
const authRoutes = require('./routes/AuthRoutes');
const userRoutes = require('./routes/UserRoutes');
const postRoutes = require('./routes/PostRoutes');
const commentRoutes = require('./routes/CommentRoutes');
const tagRoutes = require('./routes/TagRoutes');
const reportRoutes = require('./routes/ReportRoutes');
const errorHandler = require('./middleware/errorHandler');
const setupSwagger = require('./swagger');

// Swagger Setup
setupSwagger(app);

// Middlewares
app.use(helmet());

// Removes the X-Powered-By
app.disable('x-powered-by');

app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/reports', reportRoutes);

// Middleware to handle errors
app.use(errorHandler);

// Test Route
app.get('/api', (req, res) => {
  res.send('API is working!');
});

module.exports = app;