const express = require('express');
const cors = require('cors');

const errorMiddleware = require('./middleware/error.middleware');
const { authMiddleware } = require('./middleware/auth.middleware');

const projectRoutes = require('./routes/project.routes');
const issueRoutes = require('./routes/issue.routes');
const sprintRoutes = require('./routes/sprint.routes');
const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/sprints', sprintRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/test', (req, res) => {
  console.log("🔥 TEST ROUTE HIT");
  res.send("MY SERVER WORKING");
});

app.use(authMiddleware);
app.use(errorMiddleware);

module.exports = app;   